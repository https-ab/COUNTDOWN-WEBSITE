let timer;
let timeLeft = 0;
let totalTime = 0;
let isRunning = false;

const timeDisplay = document.getElementById("timeDisplay");
const minInput = document.getElementById("minInput");
const secInput = document.getElementById("secInput");
const alarmSound = document.getElementById("alarmSound");
const progressCircle = document.querySelector(".progress-circle");

document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("pauseBtn").addEventListener("click", pauseTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);

function startTimer() {
    if (isRunning) return;

    let minutes = parseInt(minInput.value);
    let seconds = parseInt(secInput.value);

    if (
        isNaN(minutes) || isNaN(seconds) ||
        minutes < 0 || seconds < 0 ||
        seconds > 59 ||
        (minutes === 0 && seconds === 0)
    ) {
        alert("Enter a valid time (seconds: 0–59)");
        return;
    }

    timeLeft = totalTime = (minutes * 60) + seconds;
    isRunning = true;

    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();
        updateCircle();

        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;
            alarmSound.play();

            // Reset UI
            timeDisplay.innerText = "00:00";
            progressCircle.style.strokeDashoffset = 502;

            // Remove previous inputs
            minInput.value = "";
            secInput.value = "";

            timeLeft = 0;
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;

    timeLeft = 0;
    updateDisplay();
    progressCircle.style.strokeDashoffset = 502;

    // Stop alarm
    alarmSound.pause();
    alarmSound.currentTime = 0;
}

function updateDisplay() {
    let min = Math.floor(timeLeft / 60);
    let sec = timeLeft % 60;
    timeDisplay.innerText = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function updateCircle() {
    let fraction = timeLeft / totalTime;
    let offset = 502 * (1 - fraction);
    progressCircle.style.strokeDashoffset = offset;
}
