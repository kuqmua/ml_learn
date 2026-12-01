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

struct Rng(u64);

impl Rng {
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
        let reward = if done { 1.0 } else { -0.02 };
        (self.state, reward, done)
    }

    fn reset(&mut self) {
        self.state = 0;
    }
}

struct Transition {
    state: usize,
    action: Action,
    reward: f64,
    done: bool,
    old_probability: f64,
    value: f64,
    next_value: f64,
    advantage: f64,
    target_value: f64,
}

#[derive(Default)]
struct Agent {
    actor: [f64; STATES],
    critic: [f64; STATES],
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

    fn rollout(&self, env: &mut Environment, rng: &mut Rng) -> Vec<Transition> {
        let mut batch = Vec::with_capacity(ROLLOUT_SIZE);
        for _ in 0..ROLLOUT_SIZE {
            let state = env.state;
            let action = if rng.next() < self.policy(state) { Action::Right } else { Action::Left };
            let (next_state, reward, done) = env.step(action);
            batch.push(Transition {
                state,
                action,
                reward,
                done,
                old_probability: self.probability(state, action),
                value: self.critic[state],
                next_value: if done { 0.0 } else { self.critic[next_state] },
                advantage: 0.0,
                target_value: 0.0,
            });
            if done {
                env.reset();
            }
        }
        batch
    }

    fn calculate_advantages(batch: &mut [Transition]) {
        let mut gae = 0.0;
        for transition in batch.iter_mut().rev() {
            let mask = if transition.done { 0.0 } else { 1.0 };
            let delta = transition.reward + GAMMA * transition.next_value - transition.value;
            gae = delta + GAMMA * LAMBDA * mask * gae;
            transition.advantage = gae;
            transition.target_value = gae + transition.value;
        }

        let n = batch.len() as f64;
        let mean = batch.iter().map(|t| t.advantage).sum::<f64>() / n;
        let variance = batch.iter().map(|t| (t.advantage - mean).powi(2)).sum::<f64>() / n;
        let std = variance.sqrt() + 1e-8;
        for transition in batch {
            transition.advantage = (transition.advantage - mean) / std;
        }
    }

    fn update(&mut self, batch: &[Transition]) {
        for _ in 0..EPOCHS {
            let mut actor_gradient = [0.0; STATES];
            let mut critic_gradient = [0.0; STATES];

            for transition in batch {
                let state = transition.state;
                let ratio = self.probability(state, transition.action) / transition.old_probability;
                let advantage = transition.advantage;
                let clipped = (advantage > 0.0 && ratio > 1.0 + EPSILON) || (advantage < 0.0 && ratio < 1.0 - EPSILON);

                if !clipped {
                    let log_probability_gradient = transition.action.number() - self.policy(state);
                    actor_gradient[state] += ratio * advantage * log_probability_gradient;
                }
                critic_gradient[state] += transition.target_value - self.critic[state];
            }

            let n = batch.len() as f64;
            for state in 0..STATES {
                self.actor[state] += ACTOR_LR * actor_gradient[state] / n;
                self.critic[state] += CRITIC_LR * critic_gradient[state] / n;
            }
        }
    }
}

fn main() {
    let mut rng = Rng(42);
    let mut env = Environment { state: 0 };
    let mut agent = Agent::default();

    for iteration in 0..ITERATIONS {
        let mut batch = agent.rollout(&mut env, &mut rng);
        let mean_reward = batch.iter().map(|t| t.reward).sum::<f64>() / batch.len() as f64;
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
