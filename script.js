let firstNum;
let secondNum;
let operator;

const add = function(firstNum, secondNum){
    return firstNum + secondNum;
};

const subtract = function(firstNum, secondNum){
    return firstNum - secondNum;
};

const multi = function(firstNum, secondNum){
    return firstNum * secondNum;
};

const divide = function(firstNum, secondNum){
    if (secondNum === 0) {
        return "Cannot divide by 0";
    }
    return firstNum / secondNum;
};

const operate = function(firstNum, secondNum, operator){
    const num1 = parseFloat(firstNum);
    const num2 = parseFloat(secondNum);
    if (isNaN(num1) || isNaN(num2)) {
        return "Invalid input";
    }

    switch (operator) {
        case "+":
            return add(num1, num2);
        
        case "-":
            return subtract(num1, num2);

        case "*":
           return multi(num1, num2);

        case "/":
            return divide(num1, num2);
        
        default:
            return "not a valid operator"
    }
}