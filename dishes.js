let dishes = [];

async function loadDishes() {
    try {
        const response = await fetch('/labs/api/dishes');
        if (!response.ok) throw new Error();
        dishes = await response.json();
        showDishes();
        restoreOrder();
    } catch (error) {
        showNotification('Не удалось загрузить меню. Обновите страницу.');
    }
}

