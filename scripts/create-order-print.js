"use strict";

function createDishTemplate(dish) {
    return `
                <div class="${dish.category}-each" data-dish="${dish.keyword}">
                    <p class="${dish.category}-name"><b>${dish.name}</b></p>
                    <p class="${dish.category}-price">${dish.price} р.</p>
                    <p class="${dish.category}-count">${dish.count}</p>
                </div>
            `;
}

const containers = {
    soup: document.querySelector(".soup-list"),
    meal: document.querySelector(".meal-list"),
    drink: document.querySelector(".drink-list")
};

for (const dish of megaMassive) {
    const container = containers[dish.category];
    if (container) {
        container.insertAdjacentHTML("beforeend", createDishTemplate(dish));
    }
}
