const titles = {
  soup: 'Суп',
  main: 'Главное блюдо',
  drink: 'Напиток'
};

const emptyText = {
  soup: 'Блюдо не выбрано',
  main: 'Блюдо не выбрано',
  drink: 'Напиток не выбран'
};

const order = { soup: null, main: null, drink: null };

const orderBox = document.querySelector('#order-summary');
const form = document.querySelector('#order-form');

for (const category in order) {//выбранные блюда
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

function updateOrder() {//блок заказа
  const nothingSelected = Object.values(order).every(function (dish) {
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

  for (const category in order) {
    form.elements[category].value = order[category] ? order[category].keyword : '';
  }
}

document.addEventListener('click', function (event) {//клик карточки
  const button = event.target.closest('.dish .dish-button');
  if (!button) return;

  const card = button.closest('.dish');
  const dish = dishes.find(function (item) {
    return item.keyword === card.dataset.dish;
  });

  order[dish.category] = dish;

  card.parentElement.querySelectorAll('.dish').forEach(function (item) {
    item.classList.remove('selected');
  });
  card.classList.add('selected');

  updateOrder();
});

updateOrder();
