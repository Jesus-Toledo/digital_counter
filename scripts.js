// Seleccionamos elementos
const counterDisplay = document.querySelector('.box');
const increaseBtn = document.querySelector('.btnIncrease');
const decreaseBtn = document.querySelector('.btnDecrease');
const resetBtn = document.querySelector('.btnReset');

// Valor inicial del contador
let count = 0;

// Función para actualizar el display
function updateDisplay() {
    counterDisplay.textContent = count;
}

// Funciones de los botones
function increase() {
    count++;
    updateDisplay();
}

function decrease() {
    count--;
    updateDisplay();
}

function reset() {
    count = 0;
    updateDisplay();
}

// Eventos
increaseBtn.addEventListener('click', increase);
decreaseBtn.addEventListener('click', decrease);
resetBtn.addEventListener('click', reset);