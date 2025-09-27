const sentences = `The quick brown fox jumps over the lazy dog . Sphinx of black quartz, judge my vow . Pack my box with five dozen liquor jugs . How vexingly quick daft zebras jump !`;

const sentenceElement = document.getElementById("sentence");
const inputElement = document.getElementById("input");
const startButton = document.getElementById("start-btn");
const timerElement = document.getElementById("timer");
const speedElement = document.getElementById("speed");
const accuracyElement = document.getElementById("accuracy");
const resultElement = document.getElementById("result");
const retryButton = document.getElementById("retry-btn");

let timeInterval;
startButton.addEventListener("click", () => {
    let seconds = 30; //// Initialize or reset the timer to 30 seconds
    inputElement.disabled = false;
    sentenceElement.textContent = sentences;
    startButton.disabled = true;

    timeInterval = setInterval(() => {
        seconds--;
        timerElement.textContent = `00:${seconds.toString().padStart(2, '0')}`;
        //.padStart(2, '0'): Ensures the string is at least two characters long, padding with '0' if needed (e.g., "09" instead of "9").
        if (seconds <= 0) {
            clearInterval(timeInterval);
            endTest();
        }
    }, 1000);
    inputElement.focus();
});

//Create a function endTest to handle actions when the timer ends.
function endTest() {
    clearInterval(timeInterval);
    inputElement.disabled = true;
    startButton.disabled = true;

    //calculate speed and accuracy
    const typedText = inputElement.value.trim();
    const correctText = sentenceElement.textContent.trim();
    const wordsTyped = typedText.split(" ");
    const correctWords = correctText.split(" ");
    
    let correctCount = 0;
    wordsTyped.forEach((word, index) => {
        if (word === correctWords[index]) {
            correctCount++;
        }
    });
    //speed
    const speed = (correctCount / 30) * 60;
    //accuracy
    const accuracy = (typedText.length / correctText.length) * 100;
    speedElement.textContent = speed.toFixed(2);
    accuracyElement.textContent = accuracy.toFixed(2);
    resultElement.style.display = "block";
}

// call endTest after 30 seconds
setTimeout(endTest, 30000);

//Task 3
retryButton.addEventListener("click", () => {
    startButton.disabled = false;
    // Hide the result section
    resultElement.style.display = "none";
    // Clear and disable the input field
    inputElement.value = "";
    inputElement.disabled = true;

    // Reset the timer display
    timerElement.textContent = "00:30";

});