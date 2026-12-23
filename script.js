/*
 * ============================================
 *  آلة حاسبة تفاعلية - أساسيات JavaScript
 *  الأسبوع 08 - المهمة 01
 * ============================================

 */

const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");
const equalsBtn = document.getElementById("equalsBtn");



let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetDisplay = false;




function appendNumber(number) {
if (shouldResetDisplay === true) {
        currentValue = "0";
        shouldResetDisplay = false;
    }
    if (number === "." && currentValue.includes("."))
 {
    return;
}
      if(currentValue === "0" && number !== "."){
    currentValue =number;
   }
   else{
    currentValue +=number
   }
    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷", "%": "%" };
function chooseOperator(op)
{
        if (operator !== null && shouldResetDisplay === false) {
        calculate();
    }
     previousValue=  currentValue; 
    operator= op ;
    shouldResetDisplay= true;
previousDisplay.textContent = previousValue + " " + symbols[operator];
        operatorButtons.forEach(button => {
        button.classList.remove("active");
        if (button.dataset.operator === op) {
            button.classList.add("active");
        }
    });
}

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});



function calculate() {
    if (operator === null) {
        return;
    }
    let a = parseFloat (previousValue);
    let b = parseFloat(currentValue);
  if ((operator === "/" || operator === "%") && b === 0) {
        clearCalculator();
        currentDisplay.textContent = "خطأ";
        shouldResetDisplay = true;
        return;
     }
    let result;
    if( operator === "+"){
       result = a + b ;
    }
    else if ( operator == "-"){
        result = a - b ;
    }
    else if ( operator == "*"){
        result = a * b ;
    }
    else if ( operator == "/"){
        result = a / b ;
    }
    else if ( operator == "%"){
        result = a % b ;
    }

    currentValue = parseFloat(result.toFixed(8)).toString();
    operator = null;
    previousValue = "";
    previousDisplay.textContent= "" ;
    shouldResetDisplay= true;
    operatorButtons.forEach(button => button.classList.remove("active"));
    updateDisplay();

}

equalsBtn.addEventListener("click", calculate);




function clearCalculator() {
    currentValue="0"
    previousValue=""
    operator= null
    shouldResetDisplay=false;
    previousDisplay.textContent="";
    operatorButtons.forEach(button => button.classList.remove("active"));
    updateDisplay();
    // TODO: أعد ضبط جميع المتغيرات والشاشة

}

function backspace() {
currentValue = currentValue.slice(0, -1);
if ( currentValue === ""){
    currentValue = "0";
}
updateDisplay();

}

clearBtn.addEventListener("click", clearCalculator);
backspaceBtn.addEventListener("click", backspace);




document.addEventListener("keydown", function(event) {
    if(event.key >= "0" && event.key <="9"){
          appendNumber(event.key);
    }
    else if( event.key === "."){
            appendNumber(event.key);
    }
    else if (event.key === "+" || event.key === "-" || event.key === "*" || event.key === "/") {
         event.preventDefault();   
        chooseOperator(event.key);     // اختيار العملية
    }
        else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
        }
         else if (event.key === "Escape") {
        clearCalculator();              // امسحي كل إشي (زر C)
    }
    else if (event.key === "Backspace") {
        backspace();              // امسحي آخر رقم
    }

});



function updateDisplay() {
    // تنسيق القيمة المعروضة
    let displayValue = currentValue;

    // تحديد طول ما يُعرض
    if (displayValue.length > 12) {
        displayValue = parseFloat(displayValue).toExponential(6);
    }

    currentDisplay.textContent = displayValue;
}

