let equationElement = document.getElementById('equation');
let resultElement = document.getElementById('result');
let buttons = document.querySelectorAll('.btn');
let themeBtn = document.getElementById('theme-btn');

let currentEquation = "";
let isRadian = true; 
let isInv = false; 

// থিম পরিবর্তন করার লজিক
themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');
    if (document.body.classList.contains('light-theme')) {
        themeBtn.innerText = '🌙 Dark Mode';
    } else {
        themeBtn.innerText = '☀️ Light Mode';
    }
});

// ফ্যাক্টোরিয়াল বের করার ফাংশন
function factorial(n) {
    if (n < 0) return "Error";
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

// বাটন ক্লিক ইভেন্ট
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        let btnText = e.target.innerText;

        // Radian এবং Degree মোড
        if (btnText === 'rad') {
            isRadian = true;
            document.getElementById('rad-btn').classList.add('active');
            document.getElementById('deg-btn').classList.remove('active');
            return;
        }
        if (btnText === 'deg') {
            isRadian = false;
            document.getElementById('deg-btn').classList.add('active');
            document.getElementById('rad-btn').classList.remove('active');
            return;
        }

        // inv বাটনের লজিক
        if (btnText === 'inv') {
            isInv = !isInv;
            e.target.classList.toggle('active');
            
            document.querySelectorAll('.fn').forEach(btn => {
                if (btn.innerText === 'sin') btn.innerText = 'asin';
                else if (btn.innerText === 'asin') btn.innerText = 'sin';
                else if (btn.innerText === 'cos') btn.innerText = 'acos';
                else if (btn.innerText === 'acos') btn.innerText = 'cos';
                else if (btn.innerText === 'tan') btn.innerText = 'atan';
                else if (btn.innerText === 'atan') btn.innerText = 'tan';
            });
            return;
        }

        if (btnText === 'AC') {
            currentEquation = "";
            equationElement.innerText = "";
            resultElement.innerText = "0";
        } 
        else if (btnText === '⌫') {
            currentEquation = currentEquation.slice(0, -1);
            equationElement.innerText = currentEquation;
        } 
        // = বাটনের লজিক শুরু
        else if (btnText === '=') {
            try {
                let evalString = currentEquation
                    .replace(/×/g, '*')
                    .replace(/÷/g, '/')
                    .replace(/π/g, 'Math.PI')
                    .replace(/e/g, 'Math.E')
                    .replace(/\^/g, '**')
                    .replace(/(\d+)!/g, 'factorial($1)')
                    .replace(/√\(/g, 'Math.sqrt(');

                if (!isRadian) {
                    // Degree মোডে থাকলে
                    evalString = evalString
                        .replace(/\basin\(/g, '(180/Math.PI) * Math.asin(')
                        .replace(/\bacos\(/g, '(180/Math.PI) * Math.acos(')
                        .replace(/\batan\(/g, '(180/Math.PI) * Math.atan(')
                        .replace(/\bsin\(/g, 'Math.sin(Math.PI/180 * ')
                        .replace(/\bcos\(/g, 'Math.cos(Math.PI/180 * ')
                        .replace(/\btan\(/g, 'Math.tan(Math.PI/180 * ');
                } else {
                    // Radian মোডে থাকলে
                    evalString = evalString
                        .replace(/\basin\(/g, 'Math.asin(')
                        .replace(/\bacos\(/g, 'Math.acos(')
                        .replace(/\batan\(/g, 'Math.atan(')
                        .replace(/\bsin\(/g, 'Math.sin(')
                        .replace(/\bcos\(/g, 'Math.cos(')
                        .replace(/\btan\(/g, 'Math.tan(');
                }

                // log এবং ln ফিক্স
                evalString = evalString
                    .replace(/\blog\(/g, 'Math.log10(')
                    .replace(/\bln\(/g, 'Math.log(');

                let finalResult = eval(evalString);
                
                // NaN বা Infinity চেক করার নতুন লজিক
                if (Number.isNaN(finalResult) || !isFinite(finalResult)) {
                    resultElement.innerText = 'Error';
                } else {
                    // দশমিকের পরের সংখ্যা ঠিক করা
                    if(finalResult % 1 !== 0 && finalResult !== undefined) {
                        finalResult = parseFloat(finalResult.toFixed(8));
                    }
                    resultElement.innerText = finalResult;
                }
            } catch (error) {
                resultElement.innerText = 'Error';
            }
        } 
        // = বাটনের লজিক শেষ
        else {
            let funcsWithBrackets = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', '√'];
            if (funcsWithBrackets.includes(btnText)) {
                currentEquation += btnText + "(";
            } else {
                currentEquation += btnText;
            }
            equationElement.innerText = currentEquation;
        }
    });
});