//! Урок 254. PPO-Clip. Актор выбирает направление, критик оценивает
//! ожидаемую награду. Обе таблицы индексируются номером клетки.
//! Один rollout используется несколько эпох, старая вероятность остаётся фиксированной.

const STATES: usize = 5;
const GOAL: usize = STATES - 1;
const GAMMA: f64 = 0.99;
const LAMBDA: f64 = 0.95;
const EPSILON: f64 = 0.2;
const ACTOR_LR: f64 = 0.5;
const CRITIC_LR: f64 = 0.5;
const ROLLOUT_SIZE: usize = 256;
const EPOCHS: usize = 8;
const ITERATIONS: usize = 200;

#[derive(Clone, Copy)]
enum Action {
    Left,
    Right,
}

impl Action {
    fn number(self) -> f64 {
        match self {
            Self::Left => 0.0,
            Self::Right => 1.0,
        }
    }
}

struct RandomGenerator(u64);

impl RandomGenerator {
    fn next(&mut self) -> f64 {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        (self.0 >> 11) as f64 / (1_u64 << 53) as f64
    }
}

struct Environment {
    state: usize,
}

impl Environment {
    fn step(&mut self, action: Action) -> (usize, f64, bool) {
        self.state = match action {
            Action::Left => self.state.saturating_sub(1),
            Action::Right => (self.state + 1).min(GOAL),
        };
        let done = self.state == GOAL;
        let action_reward = if done { 1.0 } else { -0.02 };
        (self.state, action_reward, done)
    }

    fn reset(&mut self) {
        self.state = 0;
    }
}

struct Transition {
    state: usize,
    action: Action,
    action_reward: f64,
    done: bool,
    old_probability: f64,
    value: f64,
    next_value: f64,
    estimated_action_advantage: f64,
    target_value: f64,
}

#[derive(Default)]
struct Agent {
    actor: [f64; STATES],
    critic: [f64; STATES],
}

// Градиент обнуляется только при выходе за границу в выгодную сторону.
// При отрицательном преимуществе выгодно уменьшать вероятность действия.
fn actor_gradient_is_clipped(ratio: f64, estimated_action_advantage: f64) -> bool {
    (estimated_action_advantage > 0.0 && ratio > 1.0 + EPSILON) || (estimated_action_advantage < 0.0 && ratio < 1.0 - EPSILON)
}

impl Agent {
    fn policy(&self, state: usize) -> f64 {
        1.0 / (1.0 + (-self.actor[state]).exp())
    }

    fn probability(&self, state: usize, action: Action) -> f64 {
        match action {
            Action::Right => self.policy(state),
            Action::Left => 1.0 - self.policy(state),
        }
    }

    fn rollout(&self, environment: &mut Environment, random_generator: &mut RandomGenerator) -> Vec<Transition> {
        let mut batch = Vec::with_capacity(ROLLOUT_SIZE);
        for _ in 0..ROLLOUT_SIZE {
            let state = environment.state;
            let action = if random_generator.next() < self.policy(state) {
                Action::Right
            } else {
                Action::Left
            };
            let (next_state, action_reward, done) = environment.step(action);
            batch.push(Transition {
                state,
                action,
                action_reward,
                done,
                old_probability: self.probability(state, action),
                value: self.critic[state],
                next_value: if done { 0.0 } else { self.critic[next_state] },
                estimated_action_advantage: 0.0,
                target_value: 0.0,
            });
            if done {
                environment.reset();
            }
        }
        batch
    }

    fn calculate_advantages(batch: &mut [Transition]) {
        let mut advantage_estimate = 0.0;
        for transition in batch.iter_mut().rev() {
            let continuation_multiplier = if transition.done { 0.0 } else { 1.0 };
            let temporal_difference_error = transition.action_reward + GAMMA * continuation_multiplier * transition.next_value - transition.value;
            advantage_estimate = temporal_difference_error + GAMMA * LAMBDA * continuation_multiplier * advantage_estimate;
            transition.estimated_action_advantage = advantage_estimate;
            transition.target_value = advantage_estimate + transition.value;
        }

        let batch_size = batch.len() as f64;
        let average_advantage = batch.iter().map(|transition| transition.estimated_action_advantage).sum::<f64>() / batch_size;
        let variance = batch
            .iter()
            .map(|transition| (transition.estimated_action_advantage - average_advantage).powi(2))
            .sum::<f64>()
            / batch_size;
        let advantage_standard_deviation = variance.sqrt();
        // Малое число защищает от деления на ноль, если все оценки одинаковы.
        let advantage_normalization_divisor = advantage_standard_deviation + 1e-8;
        for transition in batch {
            transition.estimated_action_advantage = (transition.estimated_action_advantage - average_advantage) / advantage_normalization_divisor;
        }
    }

    fn update(&mut self, batch: &[Transition]) {
        for _ in 0..EPOCHS {
            let mut actor_gradient = [0.0; STATES];
            let mut critic_gradient = [0.0; STATES];

            for transition in batch {
                let state = transition.state;
                let ratio = self.probability(state, transition.action) / transition.old_probability;
                let estimated_action_advantage = transition.estimated_action_advantage;
                let clipped = actor_gradient_is_clipped(ratio, estimated_action_advantage);

                if !clipped {
                    let log_probability_gradient = transition.action.number() - self.policy(state);
                    actor_gradient[state] += ratio * estimated_action_advantage * log_probability_gradient;
                }
                critic_gradient[state] += transition.target_value - self.critic[state];
            }

            let batch_size = batch.len() as f64;
            for state in 0..STATES {
                self.actor[state] += ACTOR_LR * actor_gradient[state] / batch_size;
                self.critic[state] += CRITIC_LR * critic_gradient[state] / batch_size;
            }
        }
    }
}

fn main() {
    let mut random_generator = RandomGenerator(42);
    let mut environment = Environment { state: 0 };
    let mut agent = Agent::default();

    for iteration in 0..ITERATIONS {
        let mut batch = agent.rollout(&mut environment, &mut random_generator);
        let mean_reward = batch.iter().map(|transition| transition.action_reward).sum::<f64>() / batch.len() as f64;
        if iteration % 20 == 0 || iteration == ITERATIONS - 1 {
            println!(
                "Iteration: {iteration:3} | Reward/step: {mean_reward:.4} | P(Right at 0): {:.4}",
                agent.policy(0),
            );
        }
        Agent::calculate_advantages(&mut batch);
        agent.update(&batch);
    }

    println!("\nTrained policy:");
    for state in 0..GOAL {
        let left = agent.probability(state, Action::Left) * 100.0;
        let right = agent.probability(state, Action::Right) * 100.0;
        println!("State {state}: Left = {left:.2}%, Right = {right:.2}%");
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn clipping_depends_on_sign_of_advantage() {
        assert!(actor_gradient_is_clipped(1.4, 1.0));
        assert!(!actor_gradient_is_clipped(1.4, -1.0));
        assert!(actor_gradient_is_clipped(0.6, -1.0));
        assert!(!actor_gradient_is_clipped(0.6, 1.0));
        assert!(!actor_gradient_is_clipped(1.0, 1.0));
        assert!(!actor_gradient_is_clipped(1.2, 1.0));
        assert!(!actor_gradient_is_clipped(0.8, -1.0));
    }

    #[test]
    fn terminal_step_does_not_import_reward_from_next_episode() {
        let mut batch = Agent::default().rollout(&mut Environment { state: 0 }, &mut RandomGenerator(42));
        batch.truncate(2);
        batch[0].done = true;
        batch[0].action_reward = 1.0;
        batch[0].next_value = 10.0;
        batch[1].action_reward = 100.0;
        Agent::calculate_advantages(&mut batch);
        assert_eq!(batch[0].target_value, 1.0);
    }

    #[test]
    fn training_increases_probability_of_moving_toward_goal() {
        let mut agent = Agent::default();
        let mut environment = Environment { state: 0 };
        let mut random = RandomGenerator(42);
        for _ in 0..20 {
            let mut batch = agent.rollout(&mut environment, &mut random);
            Agent::calculate_advantages(&mut batch);
            agent.update(&batch);
        }
        for state in 0..GOAL {
            assert!(agent.policy(state) > 0.5);
        }
    }
}
