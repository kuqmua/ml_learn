//! Как вход меняет время хранения
fn main() {
    // У каждого входа есть записываемое значение и отдельный сигнал управления.
    let scan = |inputs: [(f64, u8); 3]| {
        let mut state = 0.;
        inputs.map(|(signal, command)| {
            let retention = f64::from(command) / 4.0;
            state = retention * state + signal;
            state
        })
    };
    // Меняем только управление на втором шаге, оставляя длительность и записи одинаковыми.
    for (control, expected) in [(0, 0.0), (3, 0.75), (4, 1.0)] {
        let trajectory = scan([(4., 0), (0., control), (0., 1)]);
        println!("Управление {control}/4 на втором шаге: память {trajectory:?}");
        assert_eq!(trajectory, [4., f64::from(control), expected]);
    }
    // На первую запись действуют оба множителя, на вторую — только последний.
    for middle in [0., 2.] {
        let forward = scan([(4., 0), (middle, 3), (0., 1)]);
        let reverse = scan([(4., 0), (middle, 1), (0., 3)]);
        println!("Средний вход {middle}: команды 3 → 1 дают {forward:?}, команды 1 → 3 дают {reverse:?}");
        assert_eq!(reverse[2] - forward[2], middle * (0.75 - 0.25));
    }
}
