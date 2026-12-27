//! Сравнение двух расписаний агентов
fn main() {
    let add = |left: i32, right: i32| l360_80_tool_use::execute(&format!("add {left} {right}")).unwrap();
    let serial = add(add(add(2, 3), 4), 5);
    let messages = [add(2, 3), add(4, 5)];
    let combined = add(messages[0], messages[1]);
    println!("Цепь {serial}, сообщения {messages:?}, объединение {combined}");
    assert_eq!(serial, combined);
    assert_eq!(combined, 14);
}
