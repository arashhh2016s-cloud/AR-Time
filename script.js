
let time = 0;
let interval = null;

const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const input = document.getElementById("TimeInput");

const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

function showTime() {
    minutes.textContent = String(Math.floor(time / 60)).padStart(2, "0");
    seconds.textContent = String(time % 60).padStart(2, "0");
}

start.onclick = function() {
    if (interval !== null) return;

    if (time === 0) {
        const value = Number(input.value);

        if (!input.value || value <= 0 || !Number.isFinite(value)) return;

        time = Math.floor(value * 60);
        showTime();
    }

    interval = setInterval(function() {
        time--;
        showTime();

        if (time <= 0) {
            clearInterval(interval);
            interval = null;
            time = 0;
            showTime();
        }
    }, 1000);
};

stop.onclick = function() {
    clearInterval(interval);
    interval = null;
};

reset.onclick = function() {
    clearInterval(interval);
    interval = null;
    time = 0;
    showTime();
};
