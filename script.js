// ── Splash Screen → Main App ──────────────────────────
window.addEventListener('load', () => {
    const splash = document.getElementById('splash');
    const app    = document.getElementById('app');

    // After 2s fade-out animation completes (0.5s), show the app
    setTimeout(() => {
        splash.style.display = 'none';
        app.classList.remove('hidden');
        app.classList.add('show');
    }, 2500); // 2s display + 0.5s fade = 2500ms
});


// ── Calculator Logic ───────────────────────────────────
let display = document.getElementById('display');

function appendNumber(num) {
    // Prevent multiple leading zeros
    if (display.value === '0' && num === '0') return;

    // Replace lone zero with new digit
    if (display.value === '0' && num !== '0') {
        display.value = num;
        return;
    }
    display.value += num;
}

function appendOperator(op) {
    // Nothing on screen yet — allow minus for negative numbers, block others
    if (display.value === '' && op !== '-') return;

    // Prevent stacking operators
    const last = display.value[display.value.length - 1];
    if (['+', '-', '*', '/'].includes(last)) return;

    // Decimal-point guard: only one dot per number segment
    if (op === '.') {
        const lastOpIdx = Math.max(
            display.value.lastIndexOf('+'),
            display.value.lastIndexOf('-'),
            display.value.lastIndexOf('*'),
            display.value.lastIndexOf('/')
        );
        const currentNumber = display.value.substring(lastOpIdx + 1);
        if (currentNumber.includes('.')) return;
    }

    display.value += op;
}

function calculate() {
    if (display.value === '') return;

    // Division-by-zero check
    if (/\/\s*0(?![.\d])/.test(display.value)) {
        showError('Cannot ÷ by zero!');
        return;
    }

    try {
        let result = eval(display.value);

        // Handle floating-point imprecision (e.g. 0.1+0.2)
        result = parseFloat(result.toPrecision(12));

        display.value = result;
    } catch (e) {
        showError('Error');
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function showError(msg) {
    display.value = msg;
    setTimeout(() => { display.value = ''; }, 2000);
}
