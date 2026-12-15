"use strict";

let megaMassiveAPI = [];
let containers = {};

async function loadDishes() {
    try {
        megaMassiveAPI = localMegamassive;


        /* После починки сервера
        const response = await fetch("https://edu.std-900.ist.mospolytech.ru/labs/api/dishes");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        megaMassiveAPI = await response.json(); */


        initApp();
    } catch (error) {
        console.error("Ошибка загрузки меню:", error);
        alert("Не удалось загрузить меню.");
    }
}

function initApp() {
    containers = {
        soup: document.querySelector(".soup-list"),
        meal: document.querySelector(".meal-list"),
        drink: document.querySelector(".drink-list"),
        salad: document.querySelector(".salad-list"),
        dessert: document.querySelector(".dessert-list")
    };

    Object.keys(containers).forEach(cat => {
        const allDishesOfCat = megaMassiveAPI.filter(d => d.category === cat);
        renderCategory(cat, allDishesOfCat);
    });

    const savedOrder = localStorage.getItem('foodConstructOrder');
    if (savedOrder) {
        try {
            const parsedOrder = JSON.parse(savedOrder);
            Object.keys(selectedDishes).forEach(cat => {
                selectedDishes[cat] = parsedOrder[cat] || null;

                if (selectedDishes[cat]) {
                    const card = document.querySelector(`[data-dish="${selectedDishes[cat].keyword}"]`);
                    if (card) {
                        card.classList.add('selected');
                    }
                }
            });
        } catch (e) {
            console.error("Ошибка парсинга сохраненного заказа", e);
        }
    }

    document.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON' && event.target.textContent.trim() === 'Добавить') {
            const card = event.target.closest('[data-dish]');
            if (!card) return;

            const keyword = card.dataset.dish;
            const dish = megaMassiveAPI.find(d => d.keyword === keyword);
            if (!dish) return;

            const category = dish.category;

            const oldSelectedCard = document.querySelector(`.${category}-each.selected`);
            if (oldSelectedCard) {
                oldSelectedCard.classList.remove('selected');
            }

            card.classList.add('selected');
            selectedDishes[category] = dish;

            localStorage.setItem('foodConstructOrder', JSON.stringify(selectedDishes));

            updateFormDisplay();
        }
    });

    document.getElementById('reset-button')?.addEventListener('click', () => {
        Object.keys(selectedDishes).forEach(key => selectedDishes[key] = null);
        localStorage.removeItem('foodConstructOrder');

        document.querySelectorAll('[data-dish].selected').forEach(card => {
            card.classList.remove('selected');
        });

        updateFormDisplay();
    });

    updateFormDisplay();
}

function renderCategory(category, dishesToRender) {
    const container = containers[category];
    if (!container) return;
    container.innerHTML = "";

    dishesToRender.sort((a, b) => a.name.localeCompare(b.name));

    for (const dish of dishesToRender) {
        container.insertAdjacentHTML("beforeend", createDishTemplate(dish));
    }
}

function createDishTemplate(dish) {
    return `
        <div class="${dish.category}-each" data-dish="${dish.keyword}">
            <img src="${dish.image.replace('http://', 'https://')}" alt="${dish.name}">
            <p class="${dish.category}-price">${dish.price} р.</p>
            <p class="${dish.category}-name">${dish.name}</p>
            <p class="${dish.category}-count">${dish.count}</p>
            <button>Добавить</button>
        </div>
    `;
}

const selectedDishes = {
    soup: null,
    meal: null,
    drink: null,
    salad: null,
    dessert: null
};

function updateFormDisplay() {
    const summary = document.querySelector('.order-summary');

    const goToBuyBtn = document.getElementById('go-to-buy-btn');
    const hasAny = Object.values(selectedDishes).some(d => d !== null);

    if (goToBuyBtn) {
        if (hasAny) {
            goToBuyBtn.classList.add('visible');
            console.log("Кнопка показана!");
        } else {
            goToBuyBtn.classList.remove('visible');
            console.log("Кнопка скрыта.");
        }
    } else {
        console.error("Кнопка go-to-buy-btn не найдена в DOM!");
    }

    if (!summary) return;

    if (!hasAny) {
        summary.classList.add('is-empty');
        ['soup', 'meal', 'drink', 'salad', 'dessert'].forEach(cat => {
            const el = document.getElementById(`selected-${cat}`);
            if (el) el.innerHTML = '<i>Не выбрано</i>';
        });

        const totalPriceElement = document.querySelector('.total-price');
        if (totalPriceElement) totalPriceElement.textContent = '';
        return;
    }

    summary.classList.remove('is-empty');

    for (const category of ['soup', 'meal', 'drink', 'salad', 'dessert']) {
        const displayBox = document.getElementById(`selected-${category}`);
        const dish = selectedDishes[category];

        if (displayBox) {
            if (dish) {
                displayBox.innerHTML = `<b>${dish.name}</b> — ${dish.price} р.`;
                displayBox.classList.add('active');
            } else {
                displayBox.innerHTML = `<i>Не выбрано</i>`;
                displayBox.classList.remove('active');
            }
        }
    }

    const totalPriceElement = document.querySelector('.total-price');
    if (totalPriceElement) {
        const total = Object.values(selectedDishes)
            .filter(d => d !== null)
            .reduce((sum, dish) => sum + dish.price, 0);
        totalPriceElement.textContent = `${total} р.`;
    }
}

document.addEventListener('click', (event) => {
    if (event.target.id === 'go-to-buy-btn' || event.target.id === 'submit-button') {
        const hasItems = Object.values(selectedDishes).some(d => d !== null);
        if (hasItems) {
            window.location.href = 'buy-order.html';
        } else {
            alert("Вы ничего не выбрали!");
        }
    }
});

window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        console.log("Страница восстановлена из кэша, синхронизируем...");

        const savedOrder = localStorage.getItem('foodConstructOrder');
        if (savedOrder) {
            const parsed = JSON.parse(savedOrder);
            Object.keys(selectedDishes).forEach(cat => {
                selectedDishes[cat] = parsed[cat] || null;
            });
        } else {
            Object.keys(selectedDishes).forEach(cat => selectedDishes[cat] = null);
        }

        document.querySelectorAll('[data-dish].selected').forEach(card => card.classList.remove('selected'));

        Object.values(selectedDishes).forEach(dish => {
            if (dish) {
                const card = document.querySelector(`[data-dish="${dish.keyword}"]`);
                if (card) card.classList.add('selected');
            }
        });

        updateFormDisplay();
    }
});

loadDishes();
