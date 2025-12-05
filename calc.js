
/*const enter1 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("one").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}

const enter2 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("two").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter3 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("three").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter4 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("four").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter5 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("five").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter6 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("six").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter7 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("seven").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter8 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("eight").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter9 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("nine").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
const enter0 = () => {
    const heading = document.createElement("h1");
    const data = document.getElementById("zero").innerText;
    heading.innerText = data;
    const cont = document.getElementById("display");
    cont.append(heading);
}
*/
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.container button');

let currentInput = '';
let previousInput = '';
let operator = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;

        if (button.classList.contains('number') || buttonText === '.') {
            currentInput += buttonText;
            display.value = currentInput;
        } else if (button.classList.contains('operator')) {
            if (button.dataset.operator === 'clear') {
                currentInput = '';
                previousInput = '';
                operator = null;
                display.value = '';
            } else if (currentInput !== '') {
                if (previousInput !== '') {
                    calculate();
                }
                operator = button.dataset.operator;
                previousInput = currentInput;
                currentInput = '';
            }
        } else if (button.classList.contains('equals')) {
            if (currentInput !== '' && previousInput !== '' && operator !== null) {
                calculate();
                operator = null;
                previousInput = '';
            }
        }
    });
});

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            result = prev / curr;
            break;
        default:
            return;
    }
    currentInput = result.toString();
    display.value = currentInput;
}