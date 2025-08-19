const start = document.getElementById('start');
const stop = document.getElementById('stop');
const reset = document.getElementById('reset');
const timerDisplay = document.getElementById('timer');

let interval;
let timeLeft = 1500; // 25 minutos em segundos

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    let formattedTimer = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerDisplay.innerHTML = formattedTimer;
}

function startTimer() {
    interval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(); 
        if (timeLeft === 0) {  
            clearInterval(interval);
            alert("Time's up!");
            timeLeft = 1500; 
            updateTimerDisplay();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(interval);
}

function resetTimer() {
    clearInterval(interval);
    timeLeft = 1500;
    updateTimerDisplay();
}

start.addEventListener('click', startTimer);
stop.addEventListener('click', stopTimer);  
reset.addEventListener('click', resetTimer);

// Inicializa o display do temporizador
updateTimerDisplay();