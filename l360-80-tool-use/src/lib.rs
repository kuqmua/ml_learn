/// Принимается ровно одна известная операция с двумя целыми числами.
pub fn execute(text: &str) -> Option<i32> {
    let mut parts = text.split_whitespace();
    if parts.next()? != "add" {
        return None;
    }
    let left = parts.next()?.parse::<i32>().ok()?;
    let right = parts.next()?.parse::<i32>().ok()?;
    if parts.next().is_some() {
        return None;
    }
    left.checked_add(right)
}
#[test]
fn rejects_bad_calls() {
    for invalid in ["add 1", "add 1 2 3", "add 2147483647 1"] {
        assert_eq!(execute(invalid), None);
    }
}
