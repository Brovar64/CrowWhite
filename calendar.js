import { ui } from './ui.js';
import { Events } from './events.js';

export const Calendar = {
    render: (day, dayEvents) => {
        const grid = document.getElementById('calendar-grid');
        grid.innerHTML = '';
        for(let i=1; i<=30; i++) {
            const cell = document.createElement('div');
            cell.className = 'cal-cell';
            cell.textContent = i;
            if(i === day) cell.classList.add('active');

            // Подсветка событий
            if(dayEvents[i] === 'bad') cell.classList.add('event-bad');
            if(dayEvents[i] === 'good') cell.classList.add('event-good');

            grid.appendChild(cell);
        }
    },
    
    generateMonthEvents: () => {
        const map = {};
        for(let i=1; i<=30; i++) {
            const r = Math.random();
            if(r > 0.8) map[i] = 'bad';
            else if(r < 0.1) map[i] = 'good';
            else if(r > 0.4 && r < 0.6) map[i] = 'neutral'; // 20% шанс на атмосферу
        }
        return map;
    },

    processEvent: (game) => {
        const evtType = game.dayEvents[game.day] || 'empty';
        const el = document.getElementById('today-event');

        let evt = null;

        if (evtType === 'bad') {
            evt = Events.getRandom('bad');
            if (!evt) return;

            // Если есть защита - перехватываем
            if (game.activeBuffs.includes('shield')) {
                const msg = `ОТБИТО: ${evt.text}`;
                el.textContent = "Угроза устранена";
                ui.log(msg);
                game.activeBuffs = game.activeBuffs.filter(b => b !== 'shield');
                return; // Не применяем эффекты
            }
        } else if (evtType === 'good') {
            evt = Events.getRandom('good');
        } else if (evtType === 'neutral') {
            evt = Events.getRandom('neutral');
        } else {
            el.textContent = "Рутина...";
            return; // Пустой день
        }

        if (!evt) return;

        // Применяем эффекты
        el.textContent = evt.text;

        if (evt.money) {
            game.money += evt.money;
            const sign = evt.money > 0 ? '+' : '';
            ui.log(`${evt.text} (${sign}${evt.money}$)`);
        }
        if (evt.energy) {
            game.energy += evt.energy;
            if (game.energy > 5) game.energy = 5;
            if (game.energy < 0) game.energy = 0;
            const sign = evt.energy > 0 ? '+' : '';
            ui.log(`${evt.text} (${sign}${evt.energy}⚡)`);
        }

        // Если эффектов нет (только текст)
        if (!evt.money && !evt.energy) {
            ui.log(evt.text);
        }
    }
};
