let countdown;

function displayTime(remainingTime, heading) {
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  heading.textContent = `Time Remaining: ${formattedMinutes}:${formattedSeconds}`;
}

function setAlarm() {
  const input = document.getElementById("alarmSet");
  const seconds = Number(input.value);
  const heading = document.getElementById("timeRemaining");

  if (input.value.trim() === "" || !Number.isFinite(seconds) || seconds <= 0) {
    return;
  }

  clearInterval(countdown);
  pauseAlarm();

  let remainingTime = seconds;

  displayTime(remainingTime, heading);

  countdown = setInterval(() => {
    remainingTime--;

    displayTime(remainingTime, heading);

    if (remainingTime === 0) {
      clearInterval(countdown);
      playAlarm();
    }
  }, 1000);
}

function stopCountdown() {
  clearInterval(countdown);
  const heading = document.getElementById("timeRemaining");
  displayTime(0, heading);
}

window.addEventListener("load", function () {
  document.getElementById("stop").addEventListener("click", stopCountdown);
});

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
