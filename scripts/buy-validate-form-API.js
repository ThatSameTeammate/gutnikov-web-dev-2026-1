"use strict";

const orderForm = document.querySelector('.order-form form');

if (orderForm) {
    orderForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        if (typeof selectedDishes === 'undefined') {
            alert("Ошибка");
            return;
        }

        const s = selectedDishes.soup !== null;
        const m = selectedDishes.meal !== null;
        const sa = selectedDishes.salad !== null;
        const d = selectedDishes.drink !== null;
        const de = selectedDishes.dessert !== null;

        let errorMessage = "";

        if (!s && !m && !sa && !d && !de) {
            errorMessage = "Ничего не выбрано. Выберите блюда для заказа";
        }
        else if (s && m && sa && !d && !de) {
            errorMessage = "Выберите напиток.";
        }
        else if (s && !m && !sa && !d && !de) {
            errorMessage = "Выберите главное блюдо или салат";
        }
        else if (!s && !m && sa && !d && !de) {
            errorMessage = "Выберите суп или главное блюдо";
        }
        else if (!s && !m && !sa && (d || de)) {
            errorMessage = "Выберите главное блюдо";
        }

        if (errorMessage) {
            showModal(errorMessage);
            return;
        }

        const formDataForTime = new FormData(orderForm);
        const deliveryType = formDataForTime.get('order-time');
        const deliveryTime = formDataForTime.get('time');

        if (deliveryType === 'specified') {
            if (!deliveryTime) {
                showModal("Вы выбрали доставку ко времени, но не указали само время.");
                return;
            }

            const [hours, minutes] = deliveryTime.split(':').map(Number);
            const timeInMinutes = hours * 60 + minutes;

            const startTime = 7 * 60;
            const endTime = 23 * 60;

            if (timeInMinutes < startTime || timeInMinutes > endTime) {
                showModal("Доставка осуществляется только с 7:00 до 23:00. Пожалуйста, выберите другое время.");
                return;
            }
        }

        if (!orderForm.checkValidity()) {
            orderForm.reportValidity();
            return;
        }

        const formData = new FormData(orderForm);
        const orderData = {
            order: selectedDishes,
            customer: Object.fromEntries(formData.entries())
        };

        const submitBtn = document.getElementById('submit-button');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Отправка...";
        submitBtn.disabled = true;

        try {
            const response = await fetch("https://httpbin.org/post", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            });

            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status}`);
            }

            alert("Заказ успешно оформлен!");

            const history = JSON.parse(localStorage.getItem('ordersHistory') || '[]');
            const newOrder = {
                id: Date.now(),
                date: new Date().toLocaleString('ru-RU'),
                dishes: { ...selectedDishes },
                total: Object.values(selectedDishes).filter(d => d).reduce((s, d) => s + d.price, 0),
                customer: Object.fromEntries(new FormData(orderForm).entries())
            };
            history.push(newOrder);
            localStorage.setItem('ordersHistory', JSON.stringify(history));


            localStorage.removeItem('foodConstructOrder');

            Object.keys(selectedDishes).forEach(key => selectedDishes[key] = null);

            window.location.href = 'create-order.html';

        } catch (error) {
            console.error(error);
            alert("Не удалось отправить заказ. Пожалуйста, проверьте интернет и попробуйте снова.");

            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

function showModal(message) {
    const existingModal = document.getElementById('custom-modal');
    if (existingModal) existingModal.remove();

    const overlay = document.createElement('div');
    overlay.id = 'custom-modal';

    overlay.innerHTML = `
        <div class="modal-content">
            <p>${message}</p>
            <button id="modal-ok-btn" type="button">&#128076 Окей</button>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById('modal-ok-btn').addEventListener('click', () => {
        overlay.remove();
    });
}
