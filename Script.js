
let total = 0;
let wickets = 0;
let balls = 0;
let extras = 0;

// Update scoreboard
function updateScore() {

    document.getElementById("total").textContent = total;

    document.getElementById("wicket").textContent = wickets;

    document.getElementById("overs").textContent =
        Math.floor(balls / 6) + "." + (balls % 6);

    document.getElementById("extras").textContent = extras;

    document.getElementById("balls").textContent = balls;

    let runRate = balls === 0
        ? "0.00"
        : (total / (balls / 6)).toFixed(2);

    document.getElementById("crr").textContent = runRate;
}

// Get input value
function getRuns() {

    let input = document.getElementById("score");
    let value = input.value.trim();

    if (
        value === "" ||
        !Number.isSafeInteger(Number(value)) ||
        Number(value) < 0
    ) {
        showMessage("Please enter a valid number!");
        return null;
    }

    return Number(value);
}

// Clear input
function clearInput() {
    document.getElementById("score").value = "";
}

// Display message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Normal runs
function runbtn() {

    let runs = getRuns();

    if (runs === null) return;

    if (wickets >= 10) {
        showMessage("All wickets are down!");
        return;
    }

    total += runs;
    balls++;

    updateScore();
    clearInput();

    showMessage(runs + " runs added!");
}

// Wicket
function wicketsbtn() {

    if (wickets >= 10) {
        showMessage("All wickets are down!");
        return;
    }

    wickets++;
    balls++;

    updateScore();

    showMessage("Wicket! Player is out!");
}

// Wide
function widebtn() {

    let runs = getRuns();

    if (runs === null) return;

    total += runs + 1;
    extras += runs + 1;

    updateScore();
    clearInput();

    showMessage("Wide ball!");
}

// No ball
function noballbtn() {

    let runs = getRuns();

    if (runs === null) return;

    total += runs + 1;
    extras += 1;

    updateScore();
    clearInput();

    showMessage("No ball!");
}

// Byes
function byesbtn() {

    let runs = getRuns();

    if (runs === null) return;

    total += runs;
    extras += runs;
    balls++;

    updateScore();
    clearInput();

    showMessage("Byes added!");
}

// Reset match
function resetScore() {

    if (confirm("Reset the match score?")) {

        total = 0;
        wickets = 0;
        balls = 0;
        extras = 0;

        updateScore();
        clearInput();

        showMessage("Match reset successfully!");
    }
}

// Initial scoreboard
updateScore();