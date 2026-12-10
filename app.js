// ==========================================
// PUZZLE DATA
// ==========================================

const puzzles = [

    {
        id: 1,
        level: "easy",
        title: "Code Creators",
        size: 5,
        duration: 300,
        words: [
            {
                number: 1,
                answer: "REACT",
                row: 0,
                col: 1,
                direction: "down",
                clue: "Which popular JavaScript library is used to build user interfaces?",
                hints: ["It is commonly used for building websites.", "Its name starts with R."]
            },
            {
                number: 2,
                answer: "JAVA",
                row: 2,
                col: 0,
                direction: "across",
                clue: "Which programming language is famous for the phrase 'Write Once, Run Anywhere'?",
                hints: ["It is widely used in Android and backend development.", "Its name starts with J."]
            },
            {
                number: 3,
                answer: "HTML",
                row: 4,
                col: 0,
                direction: "across",
                clue: "Which language provides the basic structure of a webpage?",
                hints: ["It works with CSS and JavaScript.", "Its full form is HyperText Markup Language."]
            }
        ]
    },

    {
        id: 2,
        level: "easy",
        title: "Web & App World",
        size: 5,
        duration: 300,
        words: [
            {
                number: 1,
                answer: "CSS",
                row: 0,
                col: 0,
                direction: "across",
                clue: "Which language makes websites colourful and attractive?",
                hints: ["It controls colours, fonts and layouts.", "Its full form is Cascading Style Sheets."]
            },
            {
                number: 2,
                answer: "SQL",
                row: 0,
                col: 1,
                direction: "down",
                clue: "Which language is used to retrieve and manage data in databases?",
                hints: ["It is commonly used with MySQL and PostgreSQL.", "Its full form is Structured Query Language."]
            },
            {
                number: 3,
                answer: "SWIFT",
                row: 0,
                col: 2,
                direction: "down",
                clue: "Which programming language is commonly used to develop iOS apps?",
                hints: ["It was developed by Apple.", "Its name starts with S."]
            }
        ]
    },

    {
        id: 3,
        level: "medium",
        title: "Data Structures",
        size: 7,
        duration: 600,
        words: [
            {
                number: 1,
                answer: "PYRAMID",
                row: 3,
                col: 0,
                direction: "across",
                clue: "A tree-based structure where each parent has priority over its children.",
                hints: ["It is used to implement a priority queue.", "It starts with P."]
            },
            {
                number: 2,
                answer: "SORT",
                row: 1,
                col: 2,
                direction: "down",
                clue: "The process of arranging data in order.",
                hints: ["Merge and quick are examples.", "It starts with S."]
            }
        ]
    },

    {
        id: 4,
        level: "medium",
        title: "Programming Concepts",
        size: 7,
        duration: 600,
        words: [
            {
                number: 1,
                answer: "CLASSES",
                row: 3,
                col: 0,
                direction: "across",
                clue: "Blueprints used to create objects in object-oriented programming.",
                hints: ["They contain methods and attributes.", "They start with C."]
            },
            {
                number: 2,
                answer: "STACK",
                row: 1,
                col: 2,
                direction: "down",
                clue: "A linear data structure that follows LIFO.",
                hints: ["The last inserted element is removed first.", "It starts with S."]
            }
        ]
    },

    {
        id: 5,
        level: "hard",
        title: "Advanced Algorithms",
        size: 10,
        duration: 900,
        words: [
            {
                number: 1,
                answer: "ALGORITHM",
                row: 4,
                col: 0,
                direction: "across",
                clue: "A finite sequence of well-defined steps to solve a problem.",
                hints: ["It is the foundation of problem solving.", "It starts with A."]
            },
            {
                number: 2,
                answer: "PROGRAM",
                row: 0,
                col: 4,
                direction: "down",
                clue: "A set of instructions executed by a computer.",
                hints: ["It can be written in Python or Java.", "It starts with P."]
            }
        ]
    },

    {
        id: 6,
        level: "hard",
        title: "Advanced Technology",
        size: 10,
        duration: 900,
        words: [
            {
                number: 1,
                answer: "FRAMEWORK",
                row: 4,
                col: 0,
                direction: "across",
                clue: "A reusable structure that helps developers build applications.",
                hints: ["It provides tools and predefined components.", "It starts with F."]
            },
            {
                number: 2,
                answer: "VARIABLE",
                row: 0,
                col: 2,
                direction: "down",
                clue: "A named storage location whose value can change.",
                hints: ["It is used to store data in programming.", "It starts with V."]
            }
        ]
    }

];


// ==========================================
// PROGRESS STORAGE
// ==========================================

const STORAGE_KEY = "crosswordQuestProgress";

function defaultProgress() {
    return {
        played: 0,
        completed: 0,
        bestScore: 0,
        completedPuzzles: [],
        history: []
    };
}

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        const defaults = defaultProgress();
        if (!saved || typeof saved !== "object") return defaults;
        return {
            ...defaults,
            ...saved,
            completedPuzzles: Array.isArray(saved.completedPuzzles) ? saved.completedPuzzles : [],
            history: Array.isArray(saved.history) ? saved.history : []
        };
    } catch (error) {
        return defaultProgress();
    }
}

let progress = loadProgress();

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.warn("Progress could not be saved in this browser.", error);
    }
}

function isCompleted(id) {
    return progress.completedPuzzles.includes(id);
}

function isLevelUnlocked(level) {

    if (level === "easy") return true;

    if (level === "medium") {
        return isCompleted(1) && isCompleted(2);
    }

    if (level === "hard") {
        return isCompleted(3) && isCompleted(4);
    }

    return false;
}

function getUnlockedLevel() {

    if (isLevelUnlocked("hard")) return "HARD";

    if (isLevelUnlocked("medium")) return "MEDIUM";

    return "EASY";
}

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" + String(remaining).padStart(2, "0");
}


// ==========================================
// SCREEN NAVIGATION
// ==========================================

function showScreen(id) {

    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo(0, 0);
}

function openLevels() {

    updateLevelButtons();

    showScreen("level-screen");
}

function updateLevelButtons() {

    document.getElementById("medium-button").disabled =
        !isLevelUnlocked("medium");

    document.getElementById("medium-button").textContent =
        isLevelUnlocked("medium") ? "Explore Level →" : "🔒 Locked";

    document.getElementById("hard-button").disabled =
        !isLevelUnlocked("hard");

    document.getElementById("hard-button").textContent =
        isLevelUnlocked("hard") ? "Explore Level →" : "🔒 Locked";
}


// ==========================================
// PUZZLE SELECTION
// ==========================================

function openPuzzles(level) {

    if (!isLevelUnlocked(level)) {
        alert("Complete the previous level first!");
        return;
    }

    const container = document.getElementById("puzzle-container");

    container.innerHTML = "";

    const selectedPuzzles = puzzles.filter(function(puzzle) {
        return puzzle.level === level;
    });

    selectedPuzzles.forEach(function(puzzle) {

        const card = document.createElement("div");

        card.className = "puzzle-card";

        card.innerHTML = `
            <div class="emoji">🧩</div>
            <h3>${puzzle.title}</h3>
            <p>${puzzle.size} × ${puzzle.size} Crossword</p>
            <p>Time: ${formatTime(puzzle.duration)}</p>
            <div class="completed-label">
                ${isCompleted(puzzle.id) ? "✓ Completed" : "Not Completed"}
            </div>
            <button class="primary-btn">
                ${isCompleted(puzzle.id) ? "Play Again" : "Start Puzzle"}
            </button>
        `;

        card.querySelector("button").addEventListener("click", function() {
            startGame(puzzle);
        });

        container.appendChild(card);
    });

    showScreen("puzzle-screen");
}


// ==========================================
// GRID CREATION
// ==========================================

let currentPuzzle = null;
let grid = [];
let selectedWord = null;
let selectedDirection = "across";
let correctWords = [];
let hintCounts = {};
let score = 0;
let gameFinished = false;
let timerInterval = null;
let remainingTime = 0;
let timerPaused = false;

function createGrid(size) {

    const result = [];

    for (let row = 0; row < size; row++) {

        const line = [];

        for (let col = 0; col < size; col++) {

            line.push({
                letter: "",
                userLetter: "",
                number: "",
                blocked: true
            });

        }

        result.push(line);
    }

    return result;
}

function buildGrid(puzzle) {

    const result = createGrid(puzzle.size);

    puzzle.words.forEach(function(word) {

        for (let i = 0; i < word.answer.length; i++) {

            let row = word.row;

            let col = word.col;

            if (word.direction === "across") {
                col += i;
            } else {
                row += i;
            }

            if (
                row < 0 || row >= puzzle.size ||
                col < 0 || col >= puzzle.size
            ) {
                throw new Error("Word outside grid: " + word.answer);
            }

            const letter = word.answer[i];

            if (
                result[row][col].letter !== "" &&
                result[row][col].letter !== letter
            ) {
                throw new Error("Conflicting letters in " + word.answer);
            }

            result[row][col].letter = letter;
            result[row][col].blocked = false;

            if (i === 0) {
                result[row][col].number = word.number;
            }
        }
    });

    return result;
}


// ==========================================
// START GAME
// ==========================================

function startGame(puzzle) {

    stopTimer();

    currentPuzzle = puzzle;

    grid = buildGrid(puzzle);

    selectedWord = null;

    selectedDirection = "across";

    correctWords = [];

    hintCounts = {};

    score = 0;

    gameFinished = false;

    timerPaused = false;

    puzzle.words.forEach(function(word) {
        hintCounts[word.number] = 0;
    });

    progress.played++;

    saveProgress();

    document.getElementById("game-title").textContent = puzzle.title;

    document.getElementById("grid-size").textContent =
        puzzle.size + " × " + puzzle.size;

    document.getElementById("score").textContent = "0";

    renderGrid();

    renderClues();

    selectWord(puzzle.words[0]);

    remainingTime = puzzle.duration;

    updateTimerDisplay();

    showScreen("game-screen");

    startTimer();
}


// ==========================================
// DRAW GRID
// ==========================================

function renderGrid() {

    const container = document.getElementById("crossword-grid");

    container.innerHTML = "";

    container.style.gridTemplateColumns =
        "repeat(" + currentPuzzle.size + ", 38px)";

    for (let row = 0; row < currentPuzzle.size; row++) {

        for (let col = 0; col < currentPuzzle.size; col++) {

            const data = grid[row][col];

            const cell = document.createElement("div");

            cell.className = "cell";

            cell.dataset.row = row;

            cell.dataset.col = col;

            if (data.blocked) {

                cell.classList.add("blocked");

            } else {

                if (data.number !== "") {

                    const number = document.createElement("span");

                    number.className = "cell-number";

                    number.textContent = data.number;

                    cell.appendChild(number);
                }

                const letter = document.createElement("span");

                letter.className = "cell-letter";

                letter.textContent = data.userLetter;

                cell.appendChild(letter);

                cell.addEventListener("click", function() {
                    selectCell(row, col);
                });
            }

            container.appendChild(cell);
        }
    }

    updateGridDisplay();
}

function updateGridDisplay() {

    document.querySelectorAll(".cell").forEach(function(cell) {

        if (cell.classList.contains("blocked")) return;

        const row = Number(cell.dataset.row);

        const col = Number(cell.dataset.col);

        const letter = cell.querySelector(".cell-letter");

        if (letter) {
            letter.textContent = grid[row][col].userLetter;
        }

        cell.classList.toggle(
            "correct",
            grid[row][col].correct === true
        );
    });

    highlightWord();
}


// ==========================================
// CLUES
// ==========================================

function renderClues() {

    const across = document.getElementById("across-clues");

    const down = document.getElementById("down-clues");

    across.innerHTML = "";

    down.innerHTML = "";

    currentPuzzle.words.forEach(function(word) {

        const clue = document.createElement("div");

        clue.className = "clue";

        clue.dataset.number = word.number;

        clue.textContent = word.number + ". " + word.clue;

        clue.addEventListener("click", function() {
            selectWord(word);
        });

        if (word.direction === "across") {
            across.appendChild(clue);
        } else {
            down.appendChild(clue);
        }
    });
}

function selectWord(word) {

    selectedWord = word;

    selectedDirection = word.direction;

    highlightWord();

}

function selectCell(row, col) {

    const possible = [];

    currentPuzzle.words.forEach(function(word) {

        if (word.direction === "across") {

            if (
                word.row === row &&
                col >= word.col &&
                col < word.col + word.answer.length
            ) {
                possible.push(word);
            }

        } else {

            if (
                word.col === col &&
                row >= word.row &&
                row < word.row + word.answer.length
            ) {
                possible.push(word);
            }
        }
    });

    if (possible.length === 0) return;

    let chosen = possible[0];

    if (
        possible.length > 1 &&
        selectedWord &&
        possible.includes(selectedWord)
    ) {

        chosen = possible.find(function(word) {
            return word.direction !== selectedDirection;
        }) || possible[0];

    }

    selectWord(chosen);
}

function highlightWord() {

    document.querySelectorAll(".cell").forEach(function(cell) {
        cell.classList.remove("selected");
    });

    document.querySelectorAll(".clue").forEach(function(clue) {
        clue.classList.remove("active");
    });

    if (!selectedWord) return;

    for (let i = 0; i < selectedWord.answer.length; i++) {

        let row = selectedWord.row;

        let col = selectedWord.col;

        if (selectedWord.direction === "across") {
            col += i;
        } else {
            row += i;
        }

        const cell = document.querySelector(
            '.cell[data-row="' + row + '"][data-col="' + col + '"]'
        );

        if (cell) cell.classList.add("selected");
    }

    const clue = document.querySelector(
        '.clue[data-number="' + selectedWord.number + '"]'
    );

    if (clue) clue.classList.add("active");
}


// ==========================================
// LETTER INPUT
// ==========================================

function typeLetter(letter) {

    if (!selectedWord || gameFinished || timerPaused) return;

    if (correctWords.includes(selectedWord.number)) return;

    const word = selectedWord;

    for (let i = 0; i < word.answer.length; i++) {

        const row = word.direction === "across"
            ? word.row
            : word.row + i;

        const col = word.direction === "across"
            ? word.col + i
            : word.col;

        if (grid[row][col].userLetter === "") {

            grid[row][col].userLetter = letter.toUpperCase();

            break;
        }
    }

    updateGridDisplay();
}

function removeLetter() {

    if (!selectedWord || gameFinished || timerPaused) return;

    if (correctWords.includes(selectedWord.number)) return;

    const word = selectedWord;

    for (let i = word.answer.length - 1; i >= 0; i--) {

        const row = word.direction === "across"
            ? word.row
            : word.row + i;

        const col = word.direction === "across"
            ? word.col + i
            : word.col;

        if (grid[row][col].userLetter !== "") {

            grid[row][col].userLetter = "";

            break;
        }
    }

    updateGridDisplay();
}

document.addEventListener("keydown", function(event) {

    if (
        !currentPuzzle ||
        gameFinished ||
        timerPaused ||
        !document.getElementById("game-screen").classList.contains("active")
    ) return;

    if (/^[a-zA-Z]$/.test(event.key)) {

        typeLetter(event.key);

    } else if (event.key === "Backspace") {

        event.preventDefault();

        removeLetter();

    } else if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown"
    ) {

        event.preventDefault();

        selectNextWord();
    }
});


// ==========================================
// CHECK ANSWER AND SCORING
// ==========================================

function checkAnswer() {

    if (!selectedWord || gameFinished || timerPaused) return;

    const word = selectedWord;

    if (correctWords.includes(word.number)) return;

    let entered = "";

    for (let i = 0; i < word.answer.length; i++) {

        const row = word.direction === "across"
            ? word.row
            : word.row + i;

        const col = word.direction === "across"
            ? word.col + i
            : word.col;

        entered += grid[row][col].userLetter;
    }

    if (entered.length !== word.answer.length) {

        alert("Please fill all the letters first!");

        return;
    }

    if (entered === word.answer) {

        correctWords.push(word.number);

        const points = 5 - hintCounts[word.number];

        score += points;

        document.getElementById("score").textContent = score;

        for (let i = 0; i < word.answer.length; i++) {

            const row = word.direction === "across"
                ? word.row
                : word.row + i;

            const col = word.direction === "across"
                ? word.col + i
                : word.col;

            grid[row][col].correct = true;
        }

        updateClueStatus();

        updateGridDisplay();

        if (correctWords.length === currentPuzzle.words.length) {

            finishGame(true);

        } else {

            alert("Correct! You earned " + points + " points.");

            selectNextWord();
        }

    } else {

        score = Math.max(0, score - 1);

        document.getElementById("score").textContent = score;

        alert("Incorrect answer! 1 point deducted.");
    }
}

function updateClueStatus() {

    document.querySelectorAll(".clue").forEach(function(clue) {

        if (correctWords.includes(Number(clue.dataset.number))) {
            clue.classList.add("completed");
        }
    });
}

function selectNextWord() {

    const next = currentPuzzle.words.find(function(word) {
        return !correctWords.includes(word.number);
    });

    if (next) selectWord(next);
}


// ==========================================
// HINT SYSTEM
// ==========================================

function showHint() {

    if (!selectedWord || gameFinished || timerPaused) return;

    const word = selectedWord;

    if (correctWords.includes(word.number)) {

        alert("This word is already completed!");

        return;
    }

    if (hintCounts[word.number] >= 2) {

        alert("You have already used both hints!");

        return;
    }

    const hint = word.hints[hintCounts[word.number]];

    alert(
        "Hint " + (hintCounts[word.number] + 1) +
        ": " + hint
    );

    hintCounts[word.number]++;
}


// ==========================================
// TIMER
// ==========================================

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(function() {

        if (timerPaused || gameFinished) return;

        remainingTime--;

        updateTimerDisplay();

        if (remainingTime <= 0) {

            finishGame(false);
        }

    }, 1000);
}

function updateTimerDisplay() {

    const timer = document.getElementById("timer");

    timer.textContent = formatTime(remainingTime);

    timer.style.color = remainingTime <= 30 ? "#df547d" : "#4c5873";
}

function stopTimer() {

    clearInterval(timerInterval);

    timerInterval = null;
}

function togglePause() {

    if (gameFinished) return;

    timerPaused = !timerPaused;

    document.getElementById("pause-overlay").classList.toggle(
        "show",
        timerPaused
    );
}


// ==========================================
// FINISH GAME AND RESULT
// ==========================================

function finishGame(success) {

    if (gameFinished) return;

    gameFinished = true;

    stopTimer();

    const timeTaken = currentPuzzle.duration - remainingTime;

    if (success) {

        if (!isCompleted(currentPuzzle.id)) {

            progress.completed++;

            progress.completedPuzzles.push(currentPuzzle.id);
        }

        progress.bestScore = Math.max(progress.bestScore, score);
    }

    progress.history.push({
        title: currentPuzzle.title,
        success: success,
        score: score,
        timeTaken: timeTaken
    });

    saveProgress();

    document.getElementById("pause-overlay").classList.remove("show");

    document.getElementById("result-icon").textContent =
        success ? "🏆" : "⏰";

    document.getElementById("result-status").textContent =
        success ? "LEVEL COMPLETED" : "TIME'S UP";

    document.getElementById("result-title").textContent =
        success ? "Amazing Work!" : "Good Try!";

    document.getElementById("result-message").textContent =
        success
        ? "You solved the crossword successfully!"
        : "Time is over. Try again to complete this puzzle.";

    document.getElementById("final-score").textContent = score;

    document.getElementById("final-time").textContent =
        formatTime(timeTaken);

    document.getElementById("correct-words").textContent =
        correctWords.length + " / " + currentPuzzle.words.length;

    document.getElementById("next-btn").style.display =
        success ? "inline-block" : "none";

    updateLevelButtons();

    showScreen("result-screen");
}


// ==========================================
// RESULT PAGE BUTTONS
// ==========================================

function continueAfterResult() {

    const level = currentPuzzle.level;

    const nextPuzzle = puzzles.find(function(puzzle) {

        return puzzle.level === level && !isCompleted(puzzle.id);

    });

    if (nextPuzzle) {

        openPuzzles(level);

        return;
    }

    if (level === "easy" && isLevelUnlocked("medium")) {
        alert("Congratulations! Medium level is unlocked!");
    }

    if (level === "medium" && isLevelUnlocked("hard")) {
        alert("Congratulations! Hard level is unlocked!");
    }

    if (level === "hard") {
        alert("Congratulations! You completed all six puzzles!");
    }

    openLevels();
}

function retryPuzzle() {

    if (currentPuzzle) {
        startGame(currentPuzzle);
    }
}

function restartGame() {

    if (confirm("Are you sure you want to restart this puzzle?")) {
        startGame(currentPuzzle);
    }
}

function exitGame() {

    if (confirm("Are you sure you want to leave this puzzle?")) {

        stopTimer();

        timerPaused = false;

        document.getElementById("pause-overlay").classList.remove("show");

        openLevels();
    }
}


// ==========================================
// PROGRESS PAGE
// ==========================================

function openProgress() {

    document.getElementById("games-played").textContent =
        progress.played;

    document.getElementById("games-completed").textContent =
        progress.completed;

    document.getElementById("best-score").textContent =
        progress.bestScore;

    document.getElementById("unlocked-level").textContent =
        getUnlockedLevel();

    const history = document.getElementById("progress-history");

    history.innerHTML = "";

    if (progress.history.length === 0) {

        history.textContent = "No games played yet. Start your first puzzle!";

    } else {

        progress.history.slice().reverse().forEach(function(item) {

            const entry = document.createElement("div");

            entry.className = "history-item";

            entry.innerHTML = `
                <strong>${item.title}</strong>
                <span>${item.success ? "✓ Completed" : "Not completed"}</span>
                <span>Score: ${item.score}</span>
                <span>Time: ${formatTime(item.timeTaken)}</span>
            `;

            history.appendChild(entry);
        });
    }

    showScreen("progress-screen");
}

function resetProgress() {

    if (!confirm("Are you sure you want to reset all progress?")) {
        return;
    }

    progress = defaultProgress();

    saveProgress();

    openProgress();

    updateLevelButtons();

    alert("Progress reset successfully!");
}
