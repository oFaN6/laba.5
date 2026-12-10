// site.js

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. ЛОГИКА ФИЛЬТРАЦИИ И ПОИСКА (восстановлено)
    // ==========================================
    let activeCategory = 'Все сразу';
    let searchQuery = '';

    function applyFilters() {
        const cards = document.querySelectorAll('#ads-grid .note-card');
        let visible = 0;

        cards.forEach(card => {
            // Проверяем совпадение категории
            const catMatch = activeCategory === 'Все сразу' || card.dataset.category === activeCategory;
            // Проверяем совпадение поиска
            const searchMatch = searchQuery === '' ||
                card.dataset.title.includes(searchQuery) ||
                card.dataset.desc.includes(searchQuery);

            if (catMatch && searchMatch) {
                card.classList.remove('hidden');
                visible++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Показываем заглушку, если ничего не найдено
        let empty = document.getElementById('empty-state');
        if (visible === 0) {
            if (!empty) {
                empty = document.createElement('div');
                empty.id = 'empty-state';
                empty.className = 'empty-state';
                empty.textContent = '😕 Ничего не найдено. Попробуйте изменить фильтр или запрос.';
                document.getElementById('ads-grid').appendChild(empty);
            }
        } else if (empty) {
            empty.remove();
        }
    }

    // Обработчики для кнопок-фильтров (вкладок)
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // Снимаем активный класс со всех кнопок
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Добавляем активный класс на нажатую
            btn.classList.add('active');
            // Обновляем переменную категории
            activeCategory = btn.dataset.category;
            // Применяем фильтры
            applyFilters();
        });
    });

    // Обработчик для поля поиска
    const searchInput = document.getElementById('search-input');
    let timer;
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                searchQuery = searchInput.value.trim().toLowerCase();
                applyFilters();
            }, 200); // Небольшая задержка (дебаунс), чтобы не искать на каждую букву
        });
    }

    // ==========================================
    // 2. ОБРАБОТКА ФОРМЫ (Задание 5)
    // ==========================================
    const form = document.forms['add-form'];

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            const formData = new FormData(form);
            
            const title = formData.get('title').trim();
            const category = formData.get('category');
            const desc = formData.get('desc').trim();
            const price = formData.get('price').trim();
            const author = formData.get('author').trim();

            // Вывод в консоль разработчика
            console.log('--- Данные из формы ---');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }
            console.log('-----------------------');

            // Валидация
            if (!title || !desc || !category || !author) {
                Swal.fire({
                    icon: 'error',
                    title: 'Ошибка!',
                    text: 'Пожалуйста, заполните все обязательные поля (Заголовок, Категория, Описание, Имя).',
                    confirmButtonColor: '#6b5b4e'
                });
                return; 
            }

            // Успех
            Swal.fire({
                icon: 'success',
                title: 'Успешно!',
                text: 'Объявление опубликовано!',
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                // Логика создания карточки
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
                const empty = document.getElementById('empty-state');
                if (empty) empty.remove();
                
                grid.insertAdjacentHTML('afterbegin', cardHTML);

                // Сброс формы и закрытие окна
                form.reset();
                document.getElementById('modal-add').classList.remove('show');
                document.body.style.overflow = '';
                
                // Применяем фильтры заново, чтобы новая карточка отобразилась корректно
                applyFilters();
            });
        });
    }
});
