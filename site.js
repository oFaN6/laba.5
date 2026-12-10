// site.js

// 1. Ждем полной загрузки DOM дерева
document.addEventListener('DOMContentLoaded', () => {
    
    // 2. Поиск формы через document.forms
    const form = document.forms['add-form'];

    if (form) {
        // 3. Добавление обработчика на submit
        form.addEventListener('submit', function(event) {
            
            // 4. Предотвращаем перезагрузку страницы (поведение по умолчанию)
            event.preventDefault();

            // 5. Получение данных через FormData
            const formData = new FormData(form);

            // Получаем значения полей для валидации
            const title = formData.get('title').trim();
            const category = formData.get('category');
            const desc = formData.get('desc').trim();
            const price = formData.get('price').trim();
            const author = formData.get('author').trim();

            // 6. Отображение данных в консоли разработчика
            console.log('--- Данные из формы ---');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }
            console.log('-----------------------');

            // 7. Валидация: проверяем, что обязательные поля заполнены
            if (!title || !desc || !category || !author) {
                // Вызов SweetAlert2 с ошибкой
                Swal.fire({
                    icon: 'error',
                    title: 'Ошибка валидации',
                    text: 'Пожалуйста, заполните все обязательные поля (Заголовок, Категория, Описание, Имя).',
                    confirmButtonColor: '#6b5b4e'
                });
                return; // Прерываем выполнение
            }

            // Дополнительная валидация (например, чтобы цена не была отрицательной)
            if (price && parseFloat(price.replace(/\s/g, '').replace('₽', '')) < 0) {
                 Swal.fire({
                    icon: 'error',
                    title: 'Ошибка',
                    text: 'Цена не может быть отрицательной!',
                    confirmButtonColor: '#6b5b4e'
                });
                return;
            }

            // 8. Успешная обработка: сообщение и логика добавления
            Swal.fire({
                icon: 'success',
                title: 'Успешно!',
                text: 'Объявление опубликовано!',
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                // --- ЛОГИКА ДОБАВЛЕНИЯ КАРТОЧКИ (взята из вашего старого кода) ---
                const CATEGORY_MAP = {
                    'Работа':   { badge: 'cat-rabota',   border: '#f39c12' },
                    'Услуги':   { badge: 'cat-uslugi',   border: '#9b59b6' },
                    'Продажа':  { badge: 'cat-prodazha', border: '#d35400' },
                    'Аренда':   { badge: 'cat-arenda',   border: '#27ae60' },
                    'Разное':   { badge: 'cat-raznoe',   border: '#7f8c8d' }
                };
                const PIN_COLORS = ['pin-red', 'pin-green', 'pin-blue'];
                const cat = CATEGORY_MAP[category] || CATEGORY_MAP['Разное'];
                const pin = PIN_COLORS[Math.floor(Math.random() * PIN_COLORS.length)];
                const priceText = price ? price : '';

                // Создаем HTML карточки (экранирование можно добавить при необходимости)
                const cardHTML = `
                    <div class="col-md-4">
                        <div class="note-card" data-category="${category}" data-title="${title.toLowerCase()}" data-desc="${desc.toLowerCase()}" style="border-top-color: ${cat.border};">
                            <div class="pin ${pin}"></div>
                            <span class="cat-badge ${cat.badge}">${category}</span>
                            <span class="price">${priceText}</span>
                            <h3 class="note-title">${title}</h3>
                            <p class="note-desc">${desc}</p>
                            <div class="note-footer">
                                <div class="author">
                                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(author)}&background=random&color=fff&size=24" class="author-avatar" alt="Аватар">
                                    ${author}
                                </div>
                                <span>Только что</span>
                            </div>
                        </div>
                    </div>
                `;

                // Добавляем карточку на доску
                const grid = document.getElementById('ads-grid');
                // Убираем сообщение "Ничего не найдено", если оно есть
                const empty = document.getElementById('empty-state');
                if (empty) empty.remove();
                
                grid.insertAdjacentHTML('afterbegin', cardHTML);

                // Очищаем форму и закрываем модальное окно
                form.reset();
                document.getElementById('modal-add').classList.remove('show');
                document.body.style.overflow = '';
            });
        });
    }
});
