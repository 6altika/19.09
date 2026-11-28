const dishes = [
    {
        keyword: 'gaspacho',
        name: 'Гаспачо',
        price: 195,
        category: 'soup',
        kind: 'veg',
        count: '350 г',
        image: 'gaspacho'
    },
    {
        keyword: 'mushroom-soup',
        name: 'Грибной суп-пюре',
        price: 185,
        category: 'soup',
        kind: 'veg',
        count: '330 г',
        image: 'grib'
    },
    {
        keyword: 'norwegian-soup',
        name: 'Норвежский суп',
        price: 270,
        category: 'soup',
        kind: 'fish',
        count: '330 г',
        image: 'norv'
    },
    {
        keyword: 'fish-soup',
        name: 'Уха из лосося',
        price: 290,
        category: 'soup',
        kind: 'fish',
        count: '350 г',
        image: 'yxa'
    },
    {
        keyword: 'borscht',
        name: 'Домашний борщ',
        price: 210,
        category: 'soup',
        kind: 'meat',
        count: '350 г',
        image: 'borsht'
    },
    {
        keyword: 'meat-solyanka',
        name: 'Солянка мясная',
        price: 250,
        category: 'soup',
        kind: 'meat',
        count: '350 г',
        image: 'solyankamyas'
    },
    {
        keyword: 'fried-potatoes',
        name: 'Жареная картошка с грибами',
        price: 150,
        category: 'main',
        kind: 'veg',
        count: '250 г',
        image: 'kartox'
    },
    {
        keyword: 'lasagna',
        name: 'Лазанья',
        price: 385,
        category: 'main',
        kind: 'meat',
        count: '310 г',
        image: 'laz'
    },
    {
        keyword: 'chicken-cutlets',
        name: 'Котлеты из курицы с картофельным пюре',
        price: 225,
        category: 'main',
        kind: 'meat',
        count: '280 г',
        image: 'kotlet'
    },
    {
        keyword: 'salmon-steak',
        name: 'Стейк из лосося',
        price: 490,
        category: 'main',
        kind: 'fish',
        count: '250 г',
        image: 'steiklosos'
    },
    {
        keyword: 'fish-cutlets',
        name: 'Рыбные котлеты с рисом',
        price: 320,
        category: 'main',
        kind: 'fish',
        count: '280 г',
        image: 'ribaris'
    },
    {
        keyword: 'vegetable-risotto',
        name: 'Овощное ризотто',
        price: 260,
        category: 'main',
        kind: 'veg',
        count: '300 г',
        image: 'ovojnoerisotto'
    },
    {
        keyword: 'greek-salad',
        name: 'Греческий салат',
        price: 240,
        category: 'starter',
        kind: 'veg',
        count: '220 г',
        image: 'grechsalat'
    },
    {
        keyword: 'caesar-salad',
        name: 'Цезарь с курицей',
        price: 290,
        category: 'starter',
        kind: 'meat',
        count: '230 г',
        image: 'cezar'
    },
    {
        keyword: 'shrimp-salad',
        name: 'Салат с креветками',
        price: 350,
        category: 'starter',
        kind: 'fish',
        count: '220 г',
        image: 'salatkrevet'
    },
    {
        keyword: 'vegetable-salad',
        name: 'Овощной салат',
        price: 180,
        category: 'starter',
        kind: 'veg',
        count: '200 г',
        image: 'ovojsalat'
    },
    {
        keyword: 'bruschetta',
        name: 'Брускетты с томатами',
        price: 190,
        category: 'starter',
        kind: 'veg',
        count: '180 г',
        image: 'bryskettomat'
    },
    {
        keyword: 'avocado-toast',
        name: 'Тост с авокадо',
        price: 230,
        category: 'starter',
        kind: 'veg',
        count: '170 г',
        image: 'avokado'
    },
    {
        keyword: 'orange-juice',
        name: 'Апельсиновый сок',
        price: 120,
        category: 'drink',
        kind: 'cold',
        count: '300 мл',
        image: 'apels'
    },
    {
        keyword: 'apple-juice',
        name: 'Яблочный сок',
        price: 90,
        category: 'drink',
        kind: 'cold',
        count: '300 мл',
        image: 'yablok'
    },
    {
        keyword: 'carrot-juice',
        name: 'Морковный сок',
        price: 110,
        category: 'drink',
        kind: 'cold',
        count: '300 мл',
        image: 'morkov'
    },
    {
        keyword: 'tea',
        name: 'Чёрный чай',
        price: 80,
        category: 'drink',
        kind: 'hot',
        count: '300 мл',
        image: 'chaichern'
    },
    {
        keyword: 'coffee',
        name: 'Капучино',
        price: 150,
        category: 'drink',
        kind: 'hot',
        count: '250 мл',
        image: 'kapychino'
    },
    {
        keyword: 'cocoa',
        name: 'Горячее какао',
        price: 130,
        category: 'drink',
        kind: 'hot',
        count: '250 мл',
        image: 'kakao'
    },
    {
        keyword: 'macarons',
        name: 'Макаруны',
        price: 120,
        category: 'dessert',
        kind: 'small',
        count: '80 г',
        image: 'makaron'
    },
    {
        keyword: 'cookie',
        name: 'Шоколадное печенье',
        price: 90,
        category: 'dessert',
        kind: 'small',
        count: '70 г',
        image: 'pechenie'
    },
    {
        keyword: 'ice-cream',
        name: 'Мороженое',
        price: 110,
        category: 'dessert',
        kind: 'small',
        count: '100 г',
        image: 'morojeno'
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 220,
        category: 'dessert',
        kind: 'medium',
        count: '150 г',
        image: 'chizkeyk'
    },
    {
        keyword: 'tiramisu',
        name: 'Тирамису',
        price: 240,
        category: 'dessert',
        kind: 'medium',
        count: '160 г',
        image: 'tiramisy'
    },
    {
        keyword: 'big-cake',
        name: 'Большой шоколадный торт',
        price: 390,
        category: 'dessert',
        kind: 'large',
        count: '300 г',
        image: 'tort'
    }

];
