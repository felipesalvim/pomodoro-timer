// Seletores de Elementos
const timerElement = document.getElementById('timer');
const startPauseButton = document.getElementById('start-pause');
const resetButton = document.getElementById('reset');
const cycleCountElement = document.getElementById('cycle-count');
const totalCyclesElement = document.getElementById('total-cycles'); // Novo seletor
const notificationSound = document.getElementById('notification-sound');
const modeButtons = document.querySelectorAll('.mode-btn');

const timer = {
    // Configurações
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15,
    longBreakInterval: 4,

    // Estado
    mode: 'pomodoro',
    pomodoros: 0,
    remainingTime: {
        total: 25 * 60,
    },
    interval: null,
    isRunning: false,
};

// FUNÇÕES DE LÓGICA
function startTimer() {
    if (timer.remainingTime.total <= 0) return;

    timer.isRunning = true;
    startPauseButton.textContent = 'Pausar';

    timer.interval = setInterval(() => {
        timer.remainingTime.total--;
        updateClock();

        if (timer.remainingTime.total <= 0) {
            clearInterval(timer.interval);
            notificationSound.play();
            switchMode(); // Troca de modo automaticamente
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer.interval);
    timer.isRunning = false;
    startPauseButton.textContent = 'Iniciar';
}

function switchMode(mode) {
    // Se o modo anterior era um pomodoro, incrementa a contagem
    if (timer.mode === 'pomodoro' && !mode) {
        timer.pomodoros++;
    }
    
    // Define o próximo modo: ou o especificado, ou o automático
    timer.mode = mode || (timer.pomodoros % timer.longBreakInterval === 0 ? 'longBreak' : 'shortBreak');
    
    updateActiveButton();
    updateBodyColor();
    resetTimer();
}

// FUNÇÕES DE ATUALIZAÇÃO DA INTERFACE
function updateClock() {
    const total = timer.remainingTime.total;
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    
    timerElement.textContent = `${formattedMinutes}:${formattedSeconds}`;
    document.title = `${formattedMinutes}:${formattedSeconds} - Pomodoro Timer`;
}

function updateActiveButton() {
    modeButtons.forEach(button => {
        button.classList.remove('active');
        if (button.id === timer.mode) {
            button.classList.add('active');
        }
    });
}

function updateBodyColor() {
    document.body.style.backgroundColor = `var(--color-${timer.mode.toLowerCase().replace('break', '-break')})`;
}

function resetTimer() {
    stopTimer();
    timer.remainingTime.total = timer[timer.mode] * 60;

    // Atualiza a contagem de ciclos na interface
    cycleCountElement.textContent = timer.pomodoros % timer.longBreakInterval;
    totalCyclesElement.textContent = timer.longBreakInterval;

    updateClock();
}

// MANIPULADORES DE EVENTOS
startPauseButton.addEventListener('click', () => {
    timer.isRunning ? stopTimer() : startTimer();
});

resetButton.addEventListener('click', () => {
    if (confirm('Tem certeza de que deseja resetar o timer?')) {
        // Reseta para o modo atual, sem avançar o ciclo
        switchMode(timer.mode);
    }
});

modeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const newMode = e.target.id;
        if (timer.mode === newMode) return;

        // Confirma com o usuário se o timer estiver rodando
        if (timer.isRunning) {
            if (!confirm('O timer está rodando. Deseja realmente trocar de modo e resetar o tempo?')) {
                return;
            }
        }

        switchMode(newMode);
    });
});

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    updateActiveButton();
    resetTimer(); // Garante que tudo seja inicializado corretamente
});