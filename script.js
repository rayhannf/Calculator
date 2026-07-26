// ডিসপ্লে এবং বাটনগুলো সিলেক্ট করা
let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn'); // নম্বর এবং অপারেটর (+, -, *, /)
let clearBtn = document.getElementById('clear'); // CE বাটন
let equalBtn = document.getElementById('equal'); // = বাটন

// নম্বর এবং অপারেটর বাটনে ক্লিক করলে যা হবে
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        let value = e.target.innerText; // ক্লিক করা বাটনের লেখা

        // স্ক্রিনে শুধু 0 থাকলে তা মুছে নতুন সংখ্যা বসবে, নাহলে আগের লেখার পাশে বসবে
        if (display.value === '0' || display.value === 'Error') {
            display.value = value;
        } else {
            display.value += value;
        }
    });
});

// CE বাটনে ক্লিক করলে স্ক্রিন ক্লিয়ার হবে
clearBtn.addEventListener('click', function() {
    display.value = '0';
});

// = (সমান) বাটনে ক্লিক করলে হিসাব হবে
equalBtn.addEventListener('click', function() {
    try {
        // eval() ফাংশন স্ক্রিনের সমীকরণটি (যেমন: 2+2*5) সমাধান করে
        let result = eval(display.value); 
        
        // যদি ফলাফল ঠিক থাকে, তবে তা স্ক্রিনে দেখাবে
        if (result !== undefined) {
            display.value = result;
        }
    } catch (error) {
        // ভুল কিছু ইনপুট দিলে (যেমন: 5++6) Error দেখাবে
        display.value = 'Error';
    }
});