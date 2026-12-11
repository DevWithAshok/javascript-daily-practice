let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");
let timerId;
let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");

startBtn.onclick = function() {
    if (timerId === undefined) {
        timerId = setInterval(function() {
            seconds.textContent = String(Number(seconds.textContent) + 1).padStart(2, "0");
            if (Number(seconds.textContent) === 60) {
                seconds.textContent = 0;
                minutes.textContent = String(Number(minutes.textContent) + 1).padStart(2, "0");
            }
            if (Number(minutes.textContent) === 60) {
                clearInterval(timerId);
                timerId = undefined;
                minutes.textContent = "00";
                seconds.textContent = "00";
            }
        }, 1000);
        stopBtn.onclick = function() {
            clearInterval(timerId);
        };
    }
};
stopBtn.onclick = function() {
    clearInterval(timerId);
    timerId = undefined;
};
