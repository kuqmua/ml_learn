//! Текст вызова и выполнение
fn main() {
    let call = "add 2 3";
    let result = l360_80_tool_use::execute(call).unwrap();
    let history = [format!("Модель: {call}"), format!("Инструмент: {result}")];
    println!("{history:?}");
    assert_eq!(result, 5);
    assert_eq!(l360_80_tool_use::execute("unknown 2 3"), None);
}
