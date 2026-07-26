let currentInput = '0';
let previousInput = '';
let operator = null;

const displayElement = document.getElementById('display');

function updateDisplay() {
    // ডিসপ্লেতে ১০টি সংখ্যার বেশি যেন না দেখায় তার ব্যবস্থা
    if(currentInput.length > 10) {
        displayElement.innerText = currentInput.substring(0, 10);
    } else {
        displayElement.innerText = currentInput;
    }
}

function appendNumber(number) {
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        // একাধিক দশমিক (dot) যেন না বসতে পারে
        if (number === '.' && currentInput.includes('.')) return;
        currentInput += number;
    }
    updateDisplay();
}

function setOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    currentInput = '0';
}

function calculate() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operator) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            computation = current === 0 ? "Error" : prev / current;
            break;
        default:
            return;
    }
    
    currentInput = computation.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
}