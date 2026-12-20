/* ========================================
   CSNOWMAN — MARCOS DAVALOS
   JavaScript / WebAssembly Integration
   ======================================== */

const MAX_TRIES = 8;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let engineReady = false;
let gameOver = false;

// HTML elements
const keyboard = document.getElementById("keyboard");
const wordDisplay = document.getElementById("word");
const triesDisplay = document.getElementById("tries");
const progressBar = document.getElementById("progress-bar");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

// C++ WebAssembly functions
let newGame;
let guessLetter;
let getTries;
let getStatus;
let getWord;
let getAnswer;

// Initialize WebAssembly
var Module = {
    onRuntimeInitialized: function () {

        newGame = Module.cwrap("newGame", null, []);
        guessLetter = Module.cwrap("guessLetter", "number", ["number"]);
        getTries = Module.cwrap("getTries", "number", []);
        getStatus = Module.cwrap("getStatus", "number", []);
        getWord = Module.cwrap("getWord", "string", []);
        getAnswer = Module.cwrap("getAnswer", "string", []);

        engineReady = true;

        restartButton.disabled = false;

        startGame();
    },

    onAbort: function () {
        setMessage("Unable to initialize the game engine.", "danger");
    }
};

// Create alphabet buttons
function createKeyboard() {

    keyboard.innerHTML = "";

    for (const letter of ALPHABET) {

        const button = document.createElement("button");

        button.textContent = letter;
        button.className = "key";
        button.dataset.letter = letter;
        button.type = "button";

        button.setAttribute("aria-label", `Guess ${letter}`);

        button.addEventListener("click", function () {
            handleGuess(letter);
        });

        keyboard.appendChild(button);
    }
}

// Start or restart the game
function startGame() {

    if (!engineReady)
        return;

    newGame();

    gameOver = false;

    createKeyboard();

    updateDisplay();

    setMessage("Guess a letter to reveal the Marvel character.");
}

// Process a letter guess
function handleGuess(letter) {

    if (!engineReady || gameOver)
        return;

    letter = letter.toUpperCase();

    if (!/^[A-Z]$/.test(letter))
        return;

    const button = keyboard.querySelector(
        `[data-letter="${letter}"]`
    );

    if (!button || button.disabled)
        return;

    // Send the letter to the C++ engine
    const result = guessLetter(letter.charCodeAt(0));

    if (result === -1)
        return;

    button.disabled = true;

    if (result === 1) {

        button.classList.add("correct");

        setMessage(`Correct! ${letter} is in the name.`, "success");

    } else {

        button.classList.add("incorrect");

        setMessage(`${letter} is not in the name.`, "danger");
    }

    updateDisplay();

    checkGameStatus();
}

// Update the visual game state
function updateDisplay() {

    const tries = getTries();
    const word = getWord();

    triesDisplay.textContent = `${tries} / ${MAX_TRIES}`;

    progressBar.style.width =
        `${(tries / MAX_TRIES) * 100}%`;

    // Change progress bar color
    if (tries <= 2) {
        progressBar.style.background = "#dc3545";
    } else {
        progressBar.style.background =
            "linear-gradient(90deg, #f58220, #ffb36b)";
    }

    renderWord(word);

    updateSnowman(MAX_TRIES - tries);
}

// Display hidden and revealed letters
function renderWord(word) {

    wordDisplay.innerHTML = "";

    for (const character of word) {

        const span = document.createElement("span");

        span.className = "letter";

        if (character === " ") {

            span.classList.add("space");

        } else if (character === "_") {

            span.textContent = "";

        } else {

            span.textContent = character;
        }

        wordDisplay.appendChild(span);
    }
}

// Reveal snowman parts after incorrect guesses
function updateSnowman(incorrectGuesses) {

    for (let i = 1; i <= MAX_TRIES; i++) {

        const part = document.getElementById(`part-${i}`);

        if (part) {
            part.classList.toggle(
                "visible",
                i <= incorrectGuesses
            );
        }
    }
}

// Check whether the player won or lost
function checkGameStatus() {

    const status = getStatus();

    if (status === 1) {

        gameOver = true;

        renderWord(getAnswer());

        setMessage(
            `You won! The character was ${getAnswer()}!`,
            "success"
        );

        disableKeyboard();

    } else if (status === -1) {

        gameOver = true;

        renderWord(getAnswer());

        setMessage(
            `Game over! The character was ${getAnswer()}.`,
            "danger"
        );

        disableKeyboard();
    }
}

// Disable alphabet buttons when the game ends
function disableKeyboard() {

    const buttons = keyboard.querySelectorAll(".key");

    buttons.forEach(function (button) {
        button.disabled = true;
    });
}

// Display feedback
function setMessage(text, type = "") {

    message.textContent = text;
    message.className = type;
}

// Restart button
restartButton.addEventListener("click", startGame);

// Physical keyboard support
document.addEventListener("keydown", function (event) {

    if (event.ctrlKey || event.metaKey ||
        event.altKey || event.repeat)
        return;

    if (/^[a-zA-Z]$/.test(event.key)) {
        handleGuess(event.key);
    }
});