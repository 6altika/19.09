function createCard(dish) {
  const card = document.createElement('div');
  card.classList.add('dish');
  card.setAttribute('data-dish', dish.keyword);

  card.innerHTML = `
    <img src="images/${dish.image}.jpg" alt="${dish.name}">
    <p class="dish-price">${dish.price}₽</p>
    <p class="dish-name">${dish.name}</p>
    <p class="dish-weight">${dish.count}</p>
    <button class="dish-button" type="button">Добавить</button>
  `;//сбор содержимого

  return card;//возврат готового элемента
}

function showDishes() {
  const containers = document.querySelectorAll('.dishes');

  containers.forEach(function (container) {
    const category = container.dataset.category;

    const list = dishes.filter(function (dish) {
      return dish.category === category;
    });

    list.sort(function (a, b) {
      return a.name.localeCompare(b.name, 'ru');
    });

    list.forEach(function (dish) {
      container.appendChild(createCard(dish));
    });//добавка в контейнер
  });
}

showDishes();//вывод при загрузке
