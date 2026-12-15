"use strict";

const cardsWrapper = document.getElementById('buy-order-list');
const totalPriceElement = document.getElementById('buy-total-price');
const formTotalPriceElement = document.getElementById('buy-total-price-form');

let selectedDishes = {
    soup: null, meal: null, salad: null, drink: null, dessert: null
};

function loadOrder() {
    const savedOrder = localStorage.getItem('foodConstructOrder');
    if (savedOrder) {
        const parsed = JSON.parse(savedOrder);
        Object.keys(selectedDishes).forEach(key => {
            selectedDishes[key] = parsed[key] || null;
        });
    }
    updateUI();
}

function updateUI() {
    if (cardsWrapper) cardsWrapper.innerHTML = "";
    let total = 0;
    let hasAny = false;

    for (const category in selectedDishes) {
        const dish = selectedDishes[category];
        const formBox = document.getElementById(`selected-${category}`);

        if (dish) {
            hasAny = true;
            total += dish.price;

            if (cardsWrapper) {
                const cardHTML = `
                    <div class="${dish.category}-each selected">
                        <img src="${dish.image.replace('http://', 'https://')}" alt="${dish.name}">
                        <p class="${dish.category}-price">${dish.price} р.</p>
                        <p class="${dish.category}-name">${dish.name}</p>
                        <p class="${dish.category}-count">${dish.count}</p>
                        <button type="button" class="delete-btn" data-category="${category}">Удалить</button>
                    </div>
                `;
                cardsWrapper.insertAdjacentHTML("beforeend", cardHTML);
            }

            if (formBox) {
                formBox.innerHTML = `<b>${dish.name}</b> — ${dish.price} р.`;
                formBox.classList.add('active');
            }

        } else {
            if (formBox) {
                formBox.innerHTML = `<i>Не выбрано</i>`;
                formBox.classList.remove('active');
            }
        }
    }

    const totalText = hasAny ? `${total} р.` : "0 р.";
    if (totalPriceElement) totalPriceElement.textContent = totalText;
    if (formTotalPriceElement) formTotalPriceElement.textContent = totalText;

    if (!hasAny && cardsWrapper) {
        cardsWrapper.innerHTML = "<p><i>Вы еще не выбрали ни одного блюда.</i></p>";
    }
}

document.addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-btn')) {
        const category = event.target.dataset.category;
        selectedDishes[category] = null;
        localStorage.setItem('foodConstructOrder', JSON.stringify(selectedDishes));
        updateUI();
    }
});


document.getElementById('reset-button')?.addEventListener('click', (e) => {
    e.preventDefault();

    localStorage.removeItem('foodConstructOrder');
    Object.keys(selectedDishes).forEach(key => selectedDishes[key] = null);
    updateUI();

    document.querySelector('form').reset();
});

loadOrder();
