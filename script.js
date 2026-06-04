const timeDisplay = document.querySelector("#time");

const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");
const resetBtn = document.querySelector("#resetBtn");

let hours = 0;
let minutes = 0;
let seconds = 0;

let timer = null;

function updateTime() {
    timeDisplay.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;
}


startBtn.addEventListener("click", () => {
    if (timer) return;

    timer = setInterval(() => {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateTime();
    }, 1000);
});


stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});


resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    updateTime();
});

updateTime();