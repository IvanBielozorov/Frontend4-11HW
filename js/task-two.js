const refs = {
  stopWatchDisplay: document.getElementById("stopwatch"),
  startButton: document.getElementById("start"),
  pauseButton: document.getElementById("pause"),
  resetButton: document.getElementById("reset"),
};

const INITIAL_TIME = 10000; // 30 seconds

let startTime = 0;
let remainingTime = INITIAL_TIME;
let timeInterval;

function formatTime(ms) {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  const milliSeconds = ms % 1000;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(milliSeconds).padStart(3, "0")}`;
}

function updateTimer() {
  refs.stopWatchDisplay.textContent = formatTime(remainingTime);
}

function startTimer() {
  if (!timeInterval) {
    // remember when the countdown started
    startTime = Date.now();

    timeInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;

      // subtract elapsed time from remaining time
      remainingTime -= elapsed;

      // reset startTime for the next interval
      startTime = Date.now();

      if (Math.floor(remainingTime) === Math.floor(INITIAL_TIME / 2)) {
        refs.stopWatchDisplay.style.fontSize = "48px";
      }
      if (remainingTime <= 0) {
        remainingTime = 0;
        clearInterval(timeInterval);
        timeInterval = null;
      }

      updateTimer();
    }, 10);
  }
}

refs.startButton.addEventListener("click", startTimer);

refs.pauseButton.addEventListener("click", () => {
  clearInterval(timeInterval);
  timeInterval = null;
});

refs.resetButton.addEventListener("click", () => {
  clearInterval(timeInterval);
  timeInterval = null;
  remainingTime = INITIAL_TIME;
  updateTimer();
});

updateTimer();