/*
setInterval() 方法会不停地调用函数，直到 clearInterval() 被调用或窗口被关闭。   
setTimeout() 方法在指定的毫秒数后调用函数或计算表达式。 该方法返回一个唯一的标识符值，该值可作为参数传递给 clearTimeout() 方法，以取消对函数或表达式的调用。

*/

const timerDisplay = document.getElementById("time");
const message = document.getElementById("message");
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const resetButton = document.getElementById("resetButton");
let timer = null;
const initialSeconds = 5;
let seconds = initialSeconds;
timerDisplay.textContent = seconds;

startButton.addEventListener("click", () => {
  if (timer !== null) {
    return;
  }
  timer = setInterval(() => {
    if (seconds === 0) {
      message.textContent = "时间到！";
      stopCountdown();
      //文字三秒后消失
      setTimeout(() => {
        message.textContent = "";
      }, 3000);
      return;
    }
    seconds--;
    timerDisplay.textContent = seconds;
  }, 1000);
});
function stopCountdown() {
  //停下计时器
  clearInterval(timer);
  timer = null;
}
function resetTimer() {
  stopCountdown();
  timerDisplay.textContent = initialSeconds;
  seconds = initialSeconds;
}
stopButton.addEventListener("click", () => {
  stopCountdown();
});
resetButton.addEventListener("click", () => {
  resetTimer();
});
