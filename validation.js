//динамически создаёт уведомление и удаляет его при нажатии на кнопку «Окей».
function showNotification(text) {
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) oldNotification.remove();
    const notification = document.createElement('div');
    notification.classList.add('notification');
    notification.innerHTML = `
        <p>${text}</p>
        <button type="button">Окей</button>
    `;
    document.body.appendChild(notification);
    notification.querySelector('button').addEventListener('click', function() {
        notification.remove();
    });
}

// Проверка состава заказа
function checkOrder() {
    const soup = order.soup;
    const main = order.main;
    const starter = order.starter;
    const drink = order.drink;
    const dessert = order.dessert;

    if (!soup && !main && !starter && !drink && !dessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }
    if (soup && !main && !starter) {
        return 'Выберите главное блюдо/салат/стартер';
    }
    if (starter && !soup && !main) {
        return 'Выберите суп или главное блюдо';
    }
    if (!soup && !main && !starter) {
        return 'Выберите главное блюдо';
    }
    if (!drink) {
        return 'Выберите напиток';
    }
    return '';
}

// Проверка при отправке формы
const orderForm = document.querySelector('#order-form');
orderForm.noValidate = true;
orderForm.addEventListener('submit', function(event) {
    const message = checkOrder();
    if (message) {
        event.preventDefault();
        showNotification(message);
    } else if (!orderForm.reportValidity()) {
        event.preventDefault();
    }
});