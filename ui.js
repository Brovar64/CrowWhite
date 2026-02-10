export const ui = {
    log: (msg) => {
        const log = document.getElementById('game-log');
        const div = document.createElement('div');
        div.className = 'log-entry';

        // Получаем текущее время игры (можно просто реальное для начала, или игровой день)
        // Для атмосферы возьмем дату с игрового дня если есть доступ к game, или просто формат [Day X]
        // Поскольку ui.js не знает про game, будем передавать или использовать глобал (пока по-простому)
        // Но лучше просто добавить счетчик

        const dateStr = window.game ? `[День ${window.game.day}]` : '[SYS]';

        div.textContent = `${dateStr} ${msg}`;
        log.appendChild(div);
        log.scrollTop = log.scrollHeight;
    },

    openTab: (id) => {
        document.querySelectorAll('.tab-content').forEach(e => e.classList.remove('active'));
        const target = document.getElementById('tab-'+id);
        if(target) target.classList.add('active');
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        // Находим кнопку, которая вызвала событие, если это возможно, или просто подсвечиваем нужную
        // В данном случае мы полагаемся на то, что логика клика будет обработана
    },
    
    // Хелпер для инициализации кнопок табов, чтобы убрать onclick из HTML
    initTabs: () => {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Получаем id из атрибута или текста, но лучше добавить data-target
                // Для совместимости с текущим HTML распарсим onclick или просто сделаем маппинг
                // Но проще пока оставить глобальный ui, или переписать HTML.
                // Сделаем просто подсветку при клике:
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }
};
