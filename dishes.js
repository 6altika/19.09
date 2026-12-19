let dishes = [];

async function loadDishes() {
    try {
        const response = await fetch('/api/dishes');
        if (!response.ok) throw new Error();
        dishes = await response.json();
        showDishes();
    } catch (error) {
        showNotification('Не удалось загрузить меню. Обновите страницу.');
    }
}
