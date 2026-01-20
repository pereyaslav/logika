const price = 100;
const button = document.querySelector('.calc-btn'); // Додана точка для класу
const input = document.querySelector('#qty');
const resultField = document.querySelector('.result'); // Додані лапки та крапка

button.addEventListener('click', () => { // Додані () => для функції 
const quantity = Number(input.value); // Додано .value та перетворення на число 

if (quantity < 0) { 
resultField.innerText = 'Кількість не може бути меншою за 0!'; // Закрита лапка 
} else { 
const total = price * quantity; // Виправлено додавання на множення (*) 
resultField.innerHTML = 'До оплати: '+total + 'грн'; // Виправлений регістр innerHTML 
}
});
