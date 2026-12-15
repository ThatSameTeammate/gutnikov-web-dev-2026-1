"use strict";

const ordersListContainer = document.getElementById('orders-list');
let orders = [];

function loadOrders() {
    const savedOrders = JSON.parse(localStorage.getItem('ordersHistory') || '[]');
    orders = savedOrders.sort((a, b) => b.id - a.id);
    renderOrders();
}

function renderOrders() {
    if (!ordersListContainer) return;
    ordersListContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersListContainer.innerHTML = "<p><i>У вас пока нет оформленных заказов.</i></p>";
        return;
    }

    orders.forEach(order => {
        const orderHTML = `
            <div class="order-card" data-id="${order.id}">
                <div class="order-info">
                    <h3>Заказ от ${order.date}</h3>
                    <p>Сумма: <b>${order.total} р.</b></p>
                </div>
                <div class="order-actions">
                    <button class="btn-view" data-id="${order.id}">Подробнее</button>
                    <button class="btn-edit" data-id="${order.id}">Редактировать</button>
                    <button class="btn-delete" data-id="${order.id}">Удалить</button>
                </div>
            </div>
        `;
        ordersListContainer.insertAdjacentHTML("beforeend", orderHTML);
    });
}

document.addEventListener('click', (event) => {
    const id = Number(event.target.dataset.id);
    const order = orders.find(o => o.id === id);

    if (event.target.classList.contains('btn-view') && order) {
        openViewModal(order);
    }

    if (event.target.classList.contains('btn-edit') && order) {
        openEditModal(order);
    }

    if (event.target.classList.contains('btn-delete') && order) {
        openDeleteModal(order);
    }
});


function createModalOverlay(contentHTML) {
    const existing = document.getElementById('custom-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'custom-modal';
    overlay.innerHTML = `<div class="modal-content">${contentHTML}</div>`;
    document.body.appendChild(overlay);
    return overlay;
}

function closeModal() {
    document.getElementById('custom-modal')?.remove();
}

function openViewModal(order) {
    let dishesHtml = "";
    const catNames = { soup: "Суп", meal: "Основное блюдо", salad: "Салат", drink: "Напиток", dessert: "Десерт" };

    for (const cat in order.dishes) {
        if (order.dishes[cat]) {
            dishesHtml += `<tr>
                <td>${catNames[cat]}</td>
                <td>${order.dishes[cat].name} (${order.dishes[cat].price}₽)</td>
            </tr>`;
        }
    }

    const html = `
        <div class="modal-header">
            <h3>Просмотр заказа</h3>
            <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        
        <div class="modal-body">
            <div class="view-row">
                <div class="view-label">Дата оформления</div>
                <div class="view-value">${order.date}</div>
            </div>

            <h4>Доставка</h4>
            <div class="view-row">
                <div class="view-label">Имя получателя</div>
                <div class="view-value">${order.customer["full-name"] || 'Не указано'}</div>
            </div>
            <div class="view-row">
                <div class="view-label">Адрес доставки</div>
                <div class="view-value">${order.customer.address || 'Не указано'}</div>
            </div>
            <div class="view-row">
                <div class="view-label">Время доставки</div>
                <div class="view-value">${order.customer.time || 'Как можно скорее'}</div>
            </div>
            <div class="view-row">
                <div class="view-label">Телефон</div>
                <div class="view-value">${order.customer.phone || 'Не указано'}</div>
            </div>
            <div class="view-row">
                <div class="view-label">Email</div>
                <div class="view-value">${order.customer.email || 'Не указано'}</div>
            </div>

            <h4>Комментарий</h4>
            <p class="view-comment">${order.customer.comment || 'Нет комментария'}</p>

            <h4>Состав заказа</h4>
            <table class="view-table">
                ${dishesHtml}
            </table>
            <p class="view-total"><b>Стоимость: ${order.total}₽</b></p>
        </div>

        <div class="modal-footer">
            <button class="btn-ok" onclick="closeModal()">ОК</button>
        </div>
    `;
    createModalOverlay(html);
}

function openEditModal(order) {
    let dishesHtml = "";
    const catNames = { soup: "Суп", meal: "Основное блюдо", salad: "Салат", drink: "Напиток", dessert: "Десерт" };
    for (const cat in order.dishes) {
        if (order.dishes[cat]) {
            dishesHtml += `<tr>
                <td>${catNames[cat]}</td>
                <td>${order.dishes[cat].name} (${order.dishes[cat].price}₽)</td>
            </tr>`;
        }
    }

    const html = `
        <div class="modal-header">
            <h3>Редактирование заказа</h3>
            <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        
        <div class="modal-body">
            <div class="view-row">
                <div class="view-label">Дата оформления</div>
                <div class="view-value">${order.date}</div>
            </div>

            <h4>Доставка</h4>
            <form id="edit-order-form">
                <div class="form-group">
                    <label>Имя получателя</label>
                    <input type="text" name="full-name" value="${order.customer["full-name"] || ''}" required>
                </div>
                <div class="form-group">
                    <label>Адрес доставки</label>
                    <input type="text" name="address" value="${order.customer.address || ''}" required>
                </div>
                <div class="form-group">
                    <label>Тип доставки</label>
                    <div class="radio-group">
                        <label><input type="radio" name="order-time" value="faster" ${order.customer.orderTime === 'faster' ? 'checked' : ''}> Как можно скорее</label>
                        <label><input type="radio" name="order-time" value="specified" ${order.customer.orderTime === 'specified' ? 'checked' : ''}> Ко времени</label>
                    </div>
                </div>
                <div class="form-group">
                    <label>Время доставки</label>
                    <input type="time" name="time" value="${order.customer.time || ''}">
                </div>
                <div class="form-group">
                    <label>Телефон</label>
                    <input type="tel" name="phone" value="${order.customer.phone || ''}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value="${order.customer.email || ''}" required>
                </div>
                
                <h4>Комментарий</h4>
                <textarea name="comment" rows="3">${order.customer.comment || ''}</textarea>
            </form>

            <h4>Состав заказа</h4>
            <table class="view-table">
                ${dishesHtml}
            </table>
            <p class="view-total"><b>Стоимость: ${order.total}₽</b></p>
        </div>

        <div class="modal-footer">
            <button class="btn-cancel" onclick="closeModal()">Отмена</button>
            <button class="btn-save" id="save-edit-btn" data-id="${order.id}">Сохранить</button>
        </div>
    `;
    createModalOverlay(html);

    document.getElementById('save-edit-btn').addEventListener('click', () => {
        const form = document.getElementById('edit-order-form');

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const deliveryType = formData.get('order-time');
        const deliveryTime = formData.get('time');

        if (deliveryType === 'specified') {
            if (!deliveryTime) {
                createModalOverlay(`
        <div class="modal-header">
            <h3>Ошибка</h3>
            <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        <div class="modal-body">
            <p>Доставка осуществляется только с 7:00 до 23:00. Пожалуйста, выберите другое время.</p>
        </div>
        <div class="modal-footer">
            <button class="btn-ok" onclick="closeModal()">ОК</button>
        </div>
    `);
                return;
            }

            const [hours, minutes] = deliveryTime.split(':').map(Number);
            const timeInMinutes = hours * 60 + minutes;

            const startTime = 7 * 60;
            const endTime = 23 * 60;

            if (timeInMinutes < startTime || timeInMinutes > endTime) {
                createModalOverlay(`
        <div class="modal-header">
            <h3>Ошибка</h3>
            <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        <div class="modal-body">
            <p>Доставка осуществляется только с 7:00 до 23:00. Пожалуйста, выберите другое время.</p>
        </div>
        <div class="modal-footer">
            <button class="btn-ok" onclick="closeModal()">ОК</button>
        </div>
    `);
                return;
            }
        }

        order.customer['full-name'] = formData.get('full-name');
        order.customer.address = formData.get('address');
        order.customer['order-time'] = deliveryType;
        order.customer.time = deliveryTime;
        order.customer.phone = formData.get('phone');
        order.customer.email = formData.get('email');
        order.customer.comment = formData.get('comment');

        const allOrders = JSON.parse(localStorage.getItem('ordersHistory') || '[]');
        const index = allOrders.findIndex(o => o.id === order.id);
        if (index !== -1) {
            allOrders[index] = order;
            localStorage.setItem('ordersHistory', JSON.stringify(allOrders));
        }

        closeModal();
        loadOrders();
    });
}

function openDeleteModal(order) {
    const html = `
        <div class="modal-header">
            <h3>Удаление заказа</h3>
            <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        <div class="modal-body">
            <p>Вы уверены, что хотите удалить заказ?</p>
        </div>
        <div class="modal-footer">
            <button class="btn-cancel" onclick="closeModal()">Отмена</button>
            <button class="btn-save" id="confirm-delete-btn" data-id="${order.id}">Да</button>
        </div>
    `;
    createModalOverlay(html);

    document.getElementById('confirm-delete-btn').addEventListener('click', () => {
        orders = orders.filter(o => o.id !== order.id);
        localStorage.setItem('ordersHistory', JSON.stringify(orders));
        closeModal();
        renderOrders();
    });
}

loadOrders();
