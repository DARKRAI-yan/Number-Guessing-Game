const answer = Math.floor(Math.random() * 100) + 1;

const input = document.getElementById("guessInput");
const button = document.getElementById("guessButton");
const result = document.getElementById("result");

let running = true;

button.onclick = function () {
    if (!running) return;

    let guess = Number(input.value);

    if (isNaN(guess)) {
        result.textContent = "Please enter a valid number";
    } 
    else if (guess < 1 || guess > 100) {
        result.textContent = "Enter number between 1 and 100";
    }
    else if (guess < answer) {
        result.textContent = "Too low! Try again.";
    } 
    else if (guess > answer) {
        result.textContent = "Too high! Try again.";
    } 
    else {
        result.textContent = `🎉 Correct! The number was ${answer}`;
        running = false;
    }

    input.value = ""; // clear input
};