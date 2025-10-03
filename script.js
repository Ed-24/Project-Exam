// Variables to track time and state
let timeStarted = 0;
let timePassed = 0;
let timerRunning = null;
let lapNumber = 1;

// Get HTML elements from  index.html
const timeDisplay = document.getElementById('time');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');
const lapButton = document.getElementById('lap');
const themeButton = document.getElementById('ChangeTheme');
const lapList = document.getElementById('laps');

// This function changes milliseconds into nice HH:MM:SS:mmm format
function formatTime(milliseconds) {
    let hours = Math.floor(milliseconds / (1000 * 60 * 60));
    let minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
    let ms = milliseconds % 1000;
    return `${addZero(hours)}:${addZero(minutes)}:${addZero(seconds)}:${addZeroMs(ms)}`;
}

// if a number is less than 10, add a "0" in front of it so it looks cleaner
function addZero(number) {
    return number < 10 ? '0' + number : number;
}

function addZeroMs(number) {
    return number < 100 ? (number < 10 ? '00' + number : '0' + number) : number;
}

// Update the timer display
function updateTime() {
    timePassed = Date.now() - timeStarted;
    timeDisplay.textContent = formatTime(timePassed);
}

// when you click Start button
startButton.addEventListener('click', function() {
    if (!timerRunning) {
        timeStarted = Date.now() - timePassed;
        timerRunning = setInterval(updateTime, 10);
    }
});

// when you click Stop button
stopButton.addEventListener('click', function() {
    if (timerRunning) {
        clearInterval(timerRunning);
        timerRunning = null;
    }
});

// when you Reset button
resetButton.addEventListener('click', function() {
    clearInterval(timerRunning);
    timerRunning = null;
    timePassed = 0;
    timeDisplay.textContent = '00:00:00:000';
    lapList.innerHTML = '';
    lapNumber = 1;
});

// when you Lap button
lapButton.addEventListener('click', function() {
    if (timerRunning) {
        let lapTime = formatTime(timePassed);
        let lapItem = document.createElement('div');
        lapItem.textContent = `Lap ${lapNumber}: ${lapTime}`;
        lapList.insertBefore(lapItem, lapList.firstChild);
        lapNumber++;
    }
});

//  Theme toggle button
themeButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
});
