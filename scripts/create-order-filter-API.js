"use strict";

const activeFilters = {
    soup: null, meal: null, drink: null, salad: null, dessert: null
};

document.addEventListener('click', (event) => {
    if (event.target.classList.contains('filter-btn')) {
        if (typeof megaMassiveAPI === 'undefined' || megaMassiveAPI.length === 0) return;

        const btn = event.target;
        const filtersContainer = btn.closest('.filters');
        const category = filtersContainer.dataset.category;
        const kind = btn.dataset.kind;

        if (activeFilters[category] === kind) {
            activeFilters[category] = null;
            btn.classList.remove('active');
        } else {
            filtersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilters[category] = kind;
        }

        let filtered = megaMassiveAPI.filter(dish => dish.category === category);

        if (activeFilters[category]) {
            filtered = filtered.filter(dish => dish.kind === activeFilters[category]);
        }

        renderCategory(category, filtered);
    }
});
