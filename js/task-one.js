const refs = {
    timerEl: document.querySelector(".timer"),
    messageEl: document.querySelector(".message"),
}
let timeInSec = 0;
let total = 0;
function startTimer(hrs, min, sec) {
    let timeInSec = hrs * 3600 + min * 60 + sec;
    total = timeInSec;
  function formatTime(sec) {
    const hours = Math.floor(sec / (60 * 60));
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    const display = `${String(hours).padStart(2, "0")} : ${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;
    return display;
  }
    function updateTimer() {
        if (timeInSec === total / 2) {
            alert("Half time");
            timeInSec--
        }
    if (timeInSec > 0) {
      timeInSec--;
      refs.timerEl.textContent = formatTime(timeInSec);
    } else {
      clearInterval(timeInterval);
      messageEl.textContent = "Time is over";
    }
  }
  refs.timerEl.textContent = formatTime(timeInSec);
  const timeInterval = setInterval(updateTimer, 1000);
}
startTimer(0, 0, 10);









