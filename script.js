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

    // 1. Handle Equals Button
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

    // 2. Handle Operator Buttons (+, -, *, /)
    if (value === "+" || value === "-" || value === "*" || value === "/") { 
        // CRITICAL CHAINING CHECK: If a first number AND operator already exist,
        // calculate that pair immediately before switching to the new operator!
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
            // First time pressing an operator in this sequence
            firstNum = currentValue; 
        }

        operator = value; 
        currentValue = ""; 
        input.value += ` ${value} `; // Visually append the new operator to the screen
        isFinal = false; 
        return; 
    } 

    // 3. Handle Number Buttons
    if (input.value === "0" || isFinal) { 
        input.value = value; 
        currentValue = value; 
        isFinal = false; 
    } else { 
        input.value += value; 
        currentValue += value; 
    } 
});
// mainContainer.addEventListener("click", (event) =>{
//     if (!event.target.matches("button")){
//         return;
//     }
    
//     let button = event.target;
//     let value = button.textContent;

//     if (value === "=") {
//         if (!operator || currentValue === "") {
//             return;
//         }
//         secondNum = currentValue;
//         let result = operate(firstNum, secondNum, operator);
//         if (result !== undefined) {
//             input.value = result;
//             currentValue = result;
//             isFinal = true;
//         }
//         else {
//             input.value = "Error";
//             currentValue = "";
//         }
//         firstNum = "";
//         secondNum = "";
//         operator = "";
//         return; 
//     }
//     if (value === "+" || value === "-" || value === "*" || value === "/") {
//         operator = value;
//         firstNum = currentValue; 
//         currentValue = "";
//         input.value += ` ${value} `;
//         return; 
//     }

//     if (input.value === "0"|| isFinal) {
//         input.value = value;
//         currentValue = value;
//         isFinal = false;
//     }
//     else {
//         input.value += value;
//         currentValue += value;
//     }
// })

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

