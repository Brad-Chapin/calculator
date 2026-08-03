let firstNum = "";
let secondNum = "";
let operator = "";
let currentValue = "";
let isFinal = false;

const mainContainer = document.querySelector("#main-container");
const input = document.getElementById("input");

mainContainer.addEventListener("click", (event) => { 
    if (!event.target.matches("button")){ 
        return; 
    } 
    
    let button = event.target; 
    let value = button.textContent;

    if (value === "."){
        if (currentValue.includes(".")){
            return
        }

        if (currentValue === "" || input.value === "0"){
            input.value = input.value === "0" ? "0." : input.value + "0."
            currentValue = "0.";
        }
        else {
            input.value += value;
            currentValue += value;
        }
        return;
    }

    if (value === "backspace"){
        if (input.value === "0" || currentValue === "") {
            return
        }
        currentValue = currentValue.slice(0,-1);
        input.value = input.value.slice(0,-1);

        if (input.value === "" || currentValue === "") {
            input.value = "0";
            currentValue = "";
    }
        return;
    }

    if (value === "clear") {
        currentValue = "";
        firstNum = "";
        secondNum = "";
        operator = "";
        isFinal = false;
        input.value = "0";
        return;
    }
    if (value === "=") { 
        if (!operator || currentValue === "") { 
            return; 
        } 
        secondNum = currentValue; 
        let result = operate(firstNum, secondNum, operator); 
        
        if (result !== undefined) { 
            input.value = result; 
            currentValue = result; 
            isFinal = true; 
        } else { 
            input.value = "Error"; 
            currentValue = ""; 
        } 
        firstNum = ""; 
        secondNum = ""; 
        operator = ""; 
        return; 
    } 

    if (value === "+" || value === "-" || value === "*" || value === "/") { 
        if (firstNum !== "" && operator !== "" && currentValue !== "") {
            secondNum = currentValue;
            let result = operate(firstNum, secondNum, operator);
            
            if (result !== undefined) {
                input.value = result;
                firstNum = result.toString(); // Save the running total as the new baseline
            } else {
                input.value = "Error";
                firstNum = "";
            }
        } else {
            firstNum = currentValue; 
        }

        operator = value; 
        currentValue = ""; 
        input.value += ` ${value} `;
        isFinal = false; 
        return; 
    } 

    if (input.value === "0" || isFinal) { 
        input.value = value; 
        currentValue = value; 
        isFinal = false; 
    } else { 
        input.value += value; 
        currentValue += value; 
    } 
});

const add = function(firstNum, secondNum){
    return (firstNum + secondNum).toFixed(5);
};

const subtract = function(firstNum, secondNum){
    return (firstNum - secondNum).toFixed(5);
};

const multi = function(firstNum, secondNum){
    return (firstNum * secondNum).toFixed(5);
};

const divide = function(firstNum, secondNum){
    if (secondNum === 0) {
        return "Cannot divide by 0";
    }
    return (firstNum / secondNum).toFixed(5);
};

const operate = function(firstNum, secondNum, operator){
    const num1 = parseFloat(firstNum);
    const num2 = parseFloat(secondNum);
    if (isNaN(num1) || isNaN(num2)) {
        return;
    }

    let finalResult;

    switch (operator) {
        case "+":
            finalResult = add(num1, num2);
            break;
        
        case "-":
            finalResult = subtract(num1, num2);
            break;

        case "*":
           finalResult = multi(num1, num2);
           break;

        case "/":
            finalResult = divide(num1, num2);
            break;
        
        default:
            return "Error";
    }
    if (typeof finalResult === "string" && !isNaN(parseFloat(finalResult))) {
        return parseFloat(finalResult);
    }
    return finalResult;
}

