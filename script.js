let equationElement = document.getElementById('equation');
let resultElement = document.getElementById('result');
let buttons = document.querySelectorAll('.btn');

let currentEquation = "";
let isRadian = true; // ডিফল্টভাবে Radian মোড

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

        // Radian এবং Degree মোড পরিবর্তন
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

        // inv বাটন আপাতত লেআউটের জন্য রাখা হয়েছে (অ্যাডভান্সড ফাংশন)
        if (btnText === 'inv') return; 

        if (btnText === 'AC') {
            currentEquation = "";
            equationElement.innerText = "";
            resultElement.innerText = "0";
        } 
        else if (btnText === '⌫') {
            currentEquation = currentEquation.slice(0, -1);
            equationElement.innerText = currentEquation;
        } 
        else if (btnText === '=') {
            try {
                // মানুষের পড়ার মতো সমীকরণকে কম্পিউটারের পড়ার মতো (JavaScript Math) সমীকরণে রূপান্তর
                let evalString = currentEquation
                    .replace(/×/g, '*')
                    .replace(/÷/g, '/')
                    .replace(/π/g, 'Math.PI')
                    .replace(/e/g, 'Math.E')
                    .replace(/\^/g, '**')
                    .replace(/(\d+)!/g, 'factorial($1)') // ফ্যাক্টোরিয়াল রিপ্লেস
                    .replace(/√\(/g, 'Math.sqrt(');

                // sin, cos, tan এর জন্য Radian/Degree লজিক
                if (!isRadian) {
                    evalString = evalString
                        .replace(/sin\(/g, 'Math.sin(Math.PI/180 * ')
                        .replace(/cos\(/g, 'Math.cos(Math.PI/180 * ')
                        .replace(/tan\(/g, 'Math.tan(Math.PI/180 * ');
                } else {
                    evalString = evalString
                        .replace(/sin\(/g, 'Math.sin(')
                        .replace(/cos\(/g, 'Math.cos(')
                        .replace(/tan\(/g, 'Math.tan(');
                }

                evalString = evalString.replace(/log\(/g, 'Math.log10(').replace(/ln\(/g, 'Math.log(');

                // হিসাব করা
                let finalResult = eval(evalString);
                
                // দশমিকের পর বেশি সংখ্যা থাকলে সুন্দর করে দেখানো
                if(finalResult % 1 !== 0) {
                    finalResult = parseFloat(finalResult.toFixed(8));
                }

                resultElement.innerText = finalResult;
            } catch (error) {
                resultElement.innerText = 'Error';
            }
        } 
        else {
            // ফাংশনগুলোতে ক্লিক করলে সাথে ব্র্যাকেট যুক্ত হবে
            let funcsWithBrackets = ['sin', 'cos', 'tan', 'log', 'ln', '√'];
            if (funcsWithBrackets.includes(btnText)) {
                currentEquation += btnText + "(";
            } else {
                currentEquation += btnText;
            }
            equationElement.innerText = currentEquation;
        }
    });
});

// থিম পরিবর্তন করার লজিক
let themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', function() {
    // বডিতে 'light-theme' ক্লাসটি যুক্ত বা রিমুভ করা
    document.body.classList.toggle('light-theme');
    
    // থিম অনুযায়ী বাটনের লেখা পরিবর্তন করা
    if (document.body.classList.contains('light-theme')) {
        themeBtn.innerText = '🌙 Dark Mode';
    } else {
        themeBtn.innerText = '☀️ Light Mode';
    }
});