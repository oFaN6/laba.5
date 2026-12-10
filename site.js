// site.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.forms['add-form'];

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Предотвращаем перезагрузку страницы

            const formData = new FormData(form);
            
            const title = formData.get('title').trim();
            const category = formData.get('category');
            const desc = formData.get('desc').trim();
            const price = formData.get('price').trim();
            const author = formData.get('author').trim();

            // Вывод данных в консоль (для проверки задания)
            console.log('--- Данные из формы ---');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }

            // Валидация полей
            if (!title || !desc || !category || !author) {
                Swal.fire({
                    icon: 'error',
                    title: 'Ошибка!',
                    text: 'Пожалуйста, заполните все обязательные поля (Заголовок, Категория, Описание, Имя).',
                    confirmButtonColor: '#6b5b4e'
                });
                return; 
            }

            // Успешная отправка
            Swal.fire({
                icon: 'success',
                title: 'Успешно!',
                text: 'Объявление опубликовано!',
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                // Создание новой карточки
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

                const grid = document.getElementById('ads-grid');
                grid.insertAdjacentHTML('afterbegin', cardHTML);

                // Закрываем форму и очищаем её
                form.reset();
                document.getElementById('modal-add').classList.remove('show');
                document.body.style.overflow = '';
                
                // Сбрасываем фильтр на "Все сразу", чтобы новый элемент был виден
                const allBtn = document.querySelector('.filter-btn[data-category="Все сразу"]');
                if (allBtn) allBtn.click();
            });
        });
    }
});
