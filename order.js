const titles = {
    soup: 'Суп',
    main: 'Главное блюдо',
    starter: 'Салат или стартер',
    drink: 'Напиток',
    dessert: 'Десерт'
};

const emptyText = {
    soup: 'Блюдо не выбрано',
    main: 'Блюдо не выбрано',
    starter: 'Блюдо не выбрано',
    drink: 'Напиток не выбран',
    dessert: 'Десерт не выбран'
};

const order = {
    soup: null,
    main: null,
    starter: null,
    drink: null,
    dessert: null
};

const orderBox = document.querySelector('#order-summary');
const form = document.querySelector('#order-form');

// Создание скрытых полей формы
for (const category in order) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = category;
    form.appendChild(input);
}

function getTotal() {
    let sum = 0;
    for (const category in order) {
        if (order[category]) {
            sum += order[category].price;
        }
    }
    return sum;
}

// Обновление блока заказа
function updateOrder() {
    const nothingSelected = Object.values(order).every(function(dish) {
        return dish === null;
    });
    let html = '';

    if (nothingSelected) {
        html = '<p>Ничего не выбрано</p>';
    } else {
        for (const category in order) {
            const dish = order[category];
            const text = dish ? `${dish.name} ${dish.price}₽` : emptyText[category];
            html += `<strong>${titles[category]}</strong><p>${text}</p>`;
        }
        html += `<strong>Стоимость заказа</strong><p>${getTotal()}₽</p>`;
    }

    orderBox.innerHTML = html;

    // Заполнение полей формы
    for (const category in order) {
        form.elements[category].value = order[category] ? order[category].keyword : '';
    }
}

// Выбор блюда
document.addEventListener('click', function(event) {
    const button = event.target.closest('.dish .dish-button');
    if (!button) return;

    const card = button.closest('.dish');
    const dish = dishes.find(function(item) {
        return item.keyword === card.dataset.dish;
    });
    if (!dish) return;

    order[dish.category] = dish;

    // Выделение выбранного блюда
    card.parentElement.querySelectorAll('.dish').forEach(function(item) {
        item.classList.remove('selected');
    });
    card.classList.add('selected');

    updateOrder();
});

// Первоначальное обновление заказа
updateOrder();
