// bài 8
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0) {
        throw new Error("Không thể chia cho 0!");
    }
    return a / b;
}
export { add, subtract, multiply, divide };
