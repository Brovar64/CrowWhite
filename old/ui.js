export const ui = {
    log: (msg) => {
        const log = document.getElementById('game-log');
        if (!log) return;
        
        const div = document.createElement('div');
        div.className = 'log-entry';

        // Получаем текущее время игры
        const day = window.game ? window.game.day : 0;
        const dateStr = `[День ${day}]`;

        div.textContent = `${dateStr} ${msg}`;
        log.appendChild(div);
        log.scrollTop = log.scrollHeight;
    },

    openTab: (id) => {
        // 1. Скрыть все вкладки
        document.querySelectorAll('.tab-content').forEach(e => e.classList.remove('active'));
        
        // 2. Показать целевую
        const target = document.getElementById('tab-'+id);
        if(target) target.classList.add('active');
        
        // 3. Убрать активность со всех кнопок
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

        // 4. Добавить активность нужной кнопке (поиск по onclick)
        const buttons = document.querySelectorAll('.tab-btn');
        buttons.forEach(btn => {
            const attr = btn.getAttribute('onclick');
            // Простая проверка, содержит ли onclick имя таба
            if (attr && attr.includes(`'${id}'`)) {
                btn.classList.add('active');
            }
        });

        // 5. Обновить заголовок легенды
        const legends = {
            'bank': 'Финансы',
            'stock': 'Биржа',
            'cards': 'Колода',
            'jobs': 'Рынок труда',
            'business': 'Коммерция',
            'pc': 'Сборка ПК',
            'education': 'Образование',
            'property': 'Имущество'
        };
        const legendEl = document.getElementById('tab-legend');
        if (legendEl) {
            legendEl.textContent = legends[id] || 'Инфо';
        }
    },
    
    initTabs: () => {
        // Оставим пустым, так как onclick в HTML работает
    }
};
