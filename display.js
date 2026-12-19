// Создание карточки блюда
function createCard(dish) {
    const card = document.createElement('div');
    card.classList.add('dish');
    card.setAttribute('data-dish', dish.keyword);
    card.setAttribute('data-kind', dish.kind);

  const image = `<img src="${dish.image}" alt="${dish.name}">`;

    card.innerHTML = `
        ${image}
        <p class="dish-price">${dish.price}₽</p>
        <p class="dish-name">${dish.name}</p>
        <p class="dish-weight">${dish.count}</p>
        <button class="dish-button" type="button">Добавить</button>
    `;
    return card;
}

// Отображение блюд
function showDishes() {
    const containers = document.querySelectorAll('.dishes[data-category]');
    containers.forEach(function(container) {
        const category = container.dataset.category;
        const list = dishes.filter(function(dish) {
            return dish.category === category;
        });
        list.forEach(function(dish) {
            container.appendChild(createCard(dish));
        });
    });
}

// Фильтрация блюд
document.addEventListener('click', function(event) {
    const button = event.target.closest('.filters button');
    if (!button) return;

    const filters = button.closest('.filters');
    const category = filters.dataset.category;
    const kind = button.dataset.kind;
    const wasActive = button.classList.contains('active');

    filters.querySelectorAll('button').forEach(function(item) {
        item.classList.remove('active');
    });

    const container = document.querySelector(`.dishes[data-category="${category}"]`);
    if (!container) return;

    if (wasActive) {
        container.querySelectorAll('.dish').forEach(function(card) {
            card.style.display = '';
        });
        return;
    }

    button.classList.add('active');
    container.querySelectorAll('.dish').forEach(function(card) {
        card.style.display = card.dataset.kind === kind ? '' : 'none';
    });
});

// Запуск отображения блюд
document.addEventListener('DOMContentLoaded', loadDishes);

