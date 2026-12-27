/// Линейный разогрев. При нулевой длительности сразу используем пик.
pub fn warmup(step: u32, duration: u32, peak: f64) -> f64 {
    if duration == 0 {
        return peak;
    }
    peak * f64::from(step.min(duration)) / f64::from(duration)
}
#[test]
fn disabled() {
    assert_eq!(warmup(0, 0, 0.1), 0.1);
}
