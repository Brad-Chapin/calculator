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
    return firstNum / secondNum;
};

const operate = function(firstNum, secondNum, operator){
    switch (operator) {
        case "+":
            return add(firstNum,secondNum);
            break;
        
        case "-":
            return subtract(firstNum, secondNum);
            break;

        case "*":
           return multi(firstNum, secondNum);
            break;

        case "/":
            return divide(firstNum, secondNum);
            break;
        
        default:
            return "not a valid operator"
    }
}