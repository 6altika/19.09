const titles = {
    soup: 'Суп',
    main: 'Главное блюдо',
    starter: 'Салат или стартер',
    drink: 'Напиток',
    dessert: 'Десерт'
};


const order = {};
const fields = {soup: 'soup_id', main: 'main_course_id', starter: 'salad_id', drink: 'drink_id', dessert: 'dessert_id'};
const form = document.querySelector('#order-form');
const panel = document.querySelector('#checkout-panel');
//восстановление заказа
function restoreOrder() {
    let ids;
    try {
        ids = JSON.parse(localStorage.getItem('lunch'));
    } catch (error) {
        ids = [];
    }
    for (const category in titles) {
        order[category] = dishes.find(function(dish) {
            return dish.category === category && Array.isArray(ids) && ids.includes(dish.id);
        });
    }
    updateOrder();
}

function updateOrder() {
    const selected = Object.values(order).filter(Boolean);
    let total = 0;
    for (const dish of selected) total += dish.price;

    if (panel) {
        panel.hidden = selected.length === 0;
        document.querySelector('#total').textContent = 'Стоимость заказа: ' + total + '₽';
        const link = document.querySelector('#checkout-link');
        link.setAttribute('aria-disabled', String(Boolean(checkOrder())));
        if (checkOrder()) link.removeAttribute('href');
        else link.href = 'checkout.html';
        document.querySelectorAll('.dish').forEach(function(card) {
            card.classList.toggle('selected', selected.some(dish => dish.keyword === card.dataset.dish));
        });
        return;
    }

    const basket = document.querySelector('#basket');
    const summary = document.querySelector('#order-summary');
    basket.replaceChildren();
    summary.replaceChildren();
    document.querySelector('#empty').hidden = selected.length > 0;
    for (const category in titles) {
        const dish = order[category];
        let description = category === 'main' ? 'Не выбрано' : 'Не выбран';
        if (dish) {
            const card = createCard(dish);
            card.querySelector('button').textContent = 'Удалить';
            basket.appendChild(card);
            description = dish.name + ' ' + dish.price + '₽';
        }
        const title = document.createElement('strong');
        title.textContent = titles[category];
        const line = document.createElement('p');
        line.textContent = description;
        summary.append(title, line);
    }
    const price = document.createElement('strong');
    price.textContent = 'Стоимость заказа: ' + total + '₽';
    summary.appendChild(price);
}
//отправка
document.addEventListener('click', function(event) {
    const button = event.target.closest('.dish button');
    if (!button) return;
    const keyword = button.closest('.dish').dataset.dish;
    const dish = dishes.find(item => item.keyword === keyword);
    order[dish.category] = panel ? dish : null;
    const ids = Object.values(order).filter(Boolean).map(item => item.id);
    localStorage.setItem('lunch', JSON.stringify(ids));
    fetch('/labs/api/cart', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ids}),
        keepalive: true
    }).catch(function() {
        console.warn('Сервер недоступен. Выбор сохранён в браузере.');
    });
    updateOrder();
});

window.addEventListener('pageshow', function() {
    if (dishes.length) restoreOrder();
});
window.addEventListener('storage', function(event) {
    if (event.key === 'lunch' && dishes.length) restoreOrder();
});

if (form) {
    const time = form.elements.delivery_time;
    function updateTime() {
        time.disabled = form.elements.delivery_type.value !== 'by_time';
        time.required = !time.disabled;
    }
    updateTime();
    form.addEventListener('change', updateTime);
    form.addEventListener('reset', function() { setTimeout(updateTime, 0); });
    form.noValidate = true;
    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        const message = checkOrder();
        if (message) return showNotification(message);
        if (!form.reportValidity()) return;
        const data = Object.fromEntries(new FormData(form));
        data.subscribe = Number(form.elements.subscribe.checked);
        for (const category in fields) {
            if (order[category]) data[fields[category]] = order[category].id;
        }
        const button = form.querySelector('[type="submit"]');
        if (button.disabled) return;
        button.disabled = true;
        try {
            const response = await fetch('/labs/api/orders?api_key=' + localApiKey, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (!response.ok) return showNotification(result.error);
            localStorage.removeItem('lunch');
            restoreOrder();
            form.reset();
            showNotification('Заказ №' + result.id + ' принят.');
        } catch (error) {
            showNotification('Не удалось отправить заказ. Попробуйте ещё раз.');
        } finally {
            button.disabled = false;
        }
    });
}

