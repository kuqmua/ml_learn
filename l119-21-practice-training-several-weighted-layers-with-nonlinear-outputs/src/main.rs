// Урок 119. Соединять скрытый слой, нелинейные выходы, обратный расчёт производных и обновление
// весов.
// Обучаем небольшую сеть на XOR — задаче, где ответ зависит от сочетания двух входов.

fn main() {
    const XOR: [([f64; 2], f64); 4] = [([0.0, 0.0], 0.0), ([0.0, 1.0], 1.0), ([1.0, 0.0], 1.0), ([1.0, 1.0], 0.0)];
    // Сначала проверим решение с заданными весами. Затем обучим другую сеть с нуля.
    for (input, target) in XOR {
        let sum = input[0] + input[1];
        let hidden = [sum.max(0.0), (sum - 1.0).max(0.0)];
        let output = hidden[0] - 2.0 * hidden[1];
        println!(
            "Ручная сеть: {input:?} → ReLU {hidden:?} → {output}; без ReLU получилось бы {}",
            sum - 2.0 * (sum - 1.0)
        );
        assert_eq!(output, target);
    }

    /// Сигмоида: 1 / (1 + e^(−score)); число от 0 до 1 — вероятность класса или доля пропускаемого сигнала.
    fn sigmoid(raw_model_score: f64) -> f64 {
        1.0 / (1.0 + (-raw_model_score).exp())
    }
    /// Производная сигмоиды по её входу: output·(1−output), если output — уже вычисленная сигмоида.
    fn sigmoid_derivative(sigmoid_output: f64) -> f64 {
        sigmoid_output * (1.0 - sigmoid_output)
    }

    #[derive(Debug)]
    struct NeuralNetwork {
        hidden_weights: [[f64; 3]; 3],

        output_weights: [f64; 4],
    }
    impl NeuralNetwork {
        fn hidden(&self, features: [f64; 2]) -> [f64; 3] {
            self.hidden_weights.map(|row| sigmoid(row[0] * features[0] + row[1] * features[1] + row[2]))
        }

        fn output(&self, hidden: [f64; 3]) -> f64 {
            let score = self
                .output_weights
                .iter()
                .zip(hidden)
                .map(|(weight, activation)| weight * activation)
                .sum::<f64>();
            sigmoid(score + self.output_weights[3])
        }
    }

    fn train() -> NeuralNetwork {
        let mut network: NeuralNetwork = NeuralNetwork {
            hidden_weights: [[0.8, -0.5, 0.2], [-0.3, 0.9, -0.1], [0.2, 0.3, 0.1]],

            output_weights: [0.7, -0.8, 0.3, 0.1],
        };
        for epoch_index in 0..20_000 {
            for &(features, expected_output) in &XOR {
                let hidden_outputs = network.hidden(features);
                let output_probability: f64 = network.output(hidden_outputs);
                // Производная половины квадрата ошибки по сумме перед выходной сигмоидой.
                let output_loss_rate_of_change = (output_probability - expected_output) * sigmoid_derivative(output_probability);
                // Передаём сигнал назад через те же веса, что использовались в прямом проходе.
                let hidden_layer_loss_rates_of_change: [f64; 3] =
                    std::array::from_fn(|unit| output_loss_rate_of_change * network.output_weights[unit] * sigmoid_derivative(hidden_outputs[unit]));
                let learning_rate: f64 = 0.5;
                for hidden_neuron_index in 0..3 {
                    network.output_weights[hidden_neuron_index] -= learning_rate * output_loss_rate_of_change * hidden_outputs[hidden_neuron_index];
                    for feature_index in 0..2 {
                        network.hidden_weights[hidden_neuron_index][feature_index] -=
                            learning_rate * hidden_layer_loss_rates_of_change[hidden_neuron_index] * features[feature_index];
                    }
                    network.hidden_weights[hidden_neuron_index][2] -= learning_rate * hidden_layer_loss_rates_of_change[hidden_neuron_index];
                }
                network.output_weights[3] -= learning_rate * output_loss_rate_of_change;
            }
            if matches!(epoch_index, 0 | 1 | 9 | 99 | 999 | 9_999 | 19_999) {
                let predictions = XOR.map(|(input, _)| network.output(network.hidden(input)));
                println!("Эпоха {}: прогнозы для 00, 01, 10, 11 = {predictions:.4?}", epoch_index + 1);
            }
        }
        network
    }

    let network = train();
    let mut correct = 0;
    for (input, expected_output) in XOR {
        let hidden_layer_output = network.hidden(input);
        let probability = network.output(hidden_layer_output);
        let predicted = probability >= 0.5;
        println!("XOR {input:?}: вероятность={probability:.4}, ответ={predicted}, ожидаем={expected_output}");
        correct += usize::from(predicted == (expected_output == 1.0));
    }
    assert_eq!(correct, 4);
}

// Чему учит этот урок:
// Учимся соединять скрытый слой, нелинейные выходы, обратный расчёт производных и обновление
// весов.
// Обучаем небольшую сеть на XOR — задаче, где ответ зависит от сочетания двух входов.
