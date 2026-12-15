"use strict";

let localMegamassive = [
    { "keyword": "borch", "name": "Борщ с говядиной и сметаной", "price": 340, "category": "soup", "count": "350 г.", "image": "images/soups/borch.webp", "kind": "meat" },
    { "keyword": "pumpkin-soup", "name": "Крем-суп из тыквы с семечками", "price": 290, "category": "soup", "count": "300 г.", "image": "images/soups/pumpkin-soup.webp", "kind": "vegan" },
    { "keyword": "chicken-soup", "name": "Куриный суп с домашней лапшой", "price": 310, "category": "soup", "count": "350 г.", "image": "images/soups/chicken-soup.webp", "kind": "meat" },
    { "keyword": "tom-yam", "name": "Том-ям с креветками", "price": 450, "category": "soup", "count": "350 г.", "image": "images/soups/tom-yam.webp", "kind": "fish" },
    { "keyword": "mushroom-soup", "name": "Грибной крем-суп с трюфельным маслом", "price": 390, "category": "soup", "count": "300 г.", "image": "images/soups/mushroom-soup.webp", "kind": "vegan" },
    { "keyword": "meat-soup", "name": "Солянка мясная сборная", "price": 370, "category": "soup", "count": "350 г.", "image": "images/soups/meat-soup.webp", "kind": "meat" },
    { "keyword": "gaspacho", "name": "Гаспачо холодный с гренками", "price": 280, "category": "soup", "count": "300 г.", "image": "images/soups/gaspacho.webp", "kind": "vegan" },
    { "keyword": "brokkoli-soup", "name": "Суп-пюре из брокколи со сливками", "price": 300, "category": "soup", "count": "300 г.", "image": "images/soups/brokkoli-soup.webp", "kind": "vegan" },
    { "keyword": "fo-bo", "name": "Фо-бо с говядиной", "price": 420, "category": "soup", "count": "400 г.", "image": "images/soups/fo-bo.webp", "kind": "meat" },


    { "keyword": "pasta", "name": "Паста карбонара", "price": 420, "category": "meal", "count": "300 г.", "image": "images/meals/pasta-karbonara.webp", "kind": "meat" },
    { "keyword": "grill-chicken", "name": "Курица на гриле с овощами", "price": 390, "category": "meal", "count": "350 г.", "image": "images/meals/grill-chicken.webp", "kind": "meat" },
    { "keyword": "burger", "name": "Бургер с говядиной и картофелем фри", "price": 480, "category": "meal", "count": "400 г.", "image": "images/meals/burger.webp", "kind": "meat" },
    { "keyword": "pillaw", "name": "Плов с бараниной", "price": 410, "category": "meal", "count": "380 г.", "image": "images/meals/pillaw.webp", "kind": "meat" },
    { "keyword": "losos", "name": "Лосось запечённый с рисом и брокколи", "price": 590, "category": "meal", "count": "350 г.", "image": "images/meals/losos.webp", "kind": "fish" },
    { "keyword": "pelmeni", "name": "Пельмени домашние со сметаной", "price": 350, "category": "meal", "count": "300 г.", "image": "images/meals/pelmeni.webp", "kind": "meat" },
    { "keyword": "steak", "name": "Стейк из свинины с картофельным пюре", "price": 520, "category": "meal", "count": "400 г.", "image": "images/meals/steak.webp", "kind": "meat" },
    { "keyword": "ragu", "name": "Овощное рагу с киноа", "price": 340, "category": "meal", "count": "350 г.", "image": "images/meals/ragu.webp", "kind": "vegan" },
    { "keyword": "shaurma", "name": "Шаурма с курицей и соусом", "price": 300, "category": "meal", "count": "300 г.", "image": "images/meals/shaurma.webp", "kind": "meat" },


    { "keyword": "caesar", "name": "Цезарь с курицей", "price": 350, "category": "salad", "kind": "meat", "count": "250 г.", "image": "images/salads/caesar.webp" },
    { "keyword": "greek", "name": "Греческий салат", "price": 300, "category": "salad", "kind": "vegan", "count": "250 г.", "image": "images/salads/greek.webp" },
    { "keyword": "tuna", "name": "Салат с тунцом", "price": 380, "category": "salad", "kind": "fish", "count": "200 г.", "image": "images/salads/tuna.webp" },


    { "keyword": "orange-juice", "name": "Апельсиновый сок свежевыжатый", "price": 180, "category": "drink", "count": "300 мл.", "image": "images/drinks/orange-juice.webp", "kind": "cold" },
    { "keyword": "lemonade", "name": "Лимонад домашний с мятой", "price": 150, "category": "drink", "count": "400 мл.", "image": "images/drinks/lemonade.webp", "kind": "cold" },
    { "keyword": "capuchino", "name": "Капучино", "price": 160, "category": "drink", "count": "250 мл.", "image": "images/drinks/capuchino.webp", "kind": "hot" },
    { "keyword": "tea", "name": "Чай чёрный с лимоном", "price": 90, "category": "drink", "count": "300 мл.", "image": "images/drinks/tea.webp", "kind": "hot" },
    { "keyword": "smuzi", "name": "Смузи ягодный", "price": 220, "category": "drink", "count": "350 мл.", "image": "images/drinks/smuzi.webp", "kind": "cold" },
    { "keyword": "cola", "name": "Кола", "price": 120, "category": "drink", "count": "500 мл.", "image": "images/drinks/cola.webp", "kind": "cold" },
    { "keyword": "water", "name": "Минеральная вода без газа", "price": 80, "category": "drink", "count": "500 мл.", "image": "images/drinks/mineral-water.webp", "kind": "cold" },
    { "keyword": "coctail", "name": "Молочный коктейль ванильный", "price": 200, "category": "drink", "count": "400 мл.", "image": "images/drinks/coctail.webp", "kind": "cold" },
    { "keyword": "compot", "name": "Компот из сухофруктов", "price": 100, "category": "drink", "count": "300 мл.", "image": "images/drinks/kompot.webp", "kind": "cold" },


    { "keyword": "cheesecake", "name": "Чизкейк", "price": 250, "category": "dessert", "kind": "small", "count": "100 г.", "image": "images/desserts/cheesecake.webp" },
    { "keyword": "tiramisu", "name": "Тирамису", "price": 350, "category": "dessert", "kind": "medium", "count": "150 г.", "image": "images/desserts/tiramisu.webp" },
    { "keyword": "eclair", "name": "Эклер", "price": 450, "category": "dessert", "kind": "large", "count": "250 г.", "image": "images/desserts/eclair.webp" }
]
