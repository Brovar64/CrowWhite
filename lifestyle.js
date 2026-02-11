import { EDUCATION_DB } from './education_data.js';
import { PROPERTY_DB } from './property_data.js';
import { ui } from './ui.js';

export class Lifestyle {
    
    static init(game) {
        // Init data structures if not present
        if (!game.education) game.education = {};
        if (!game.property) game.property = {};
    }

    static render(game) {
        const eduContainer = document.getElementById('education-list');
        const propContainer = document.getElementById('property-list');

        if (eduContainer) {
            eduContainer.innerHTML = '';
            this.renderEducationList(game, eduContainer);
        }

        if (propContainer) {
            propContainer.innerHTML = '';
            this.renderPropertyList(game, propContainer);
        }
    }

    static renderEducationList(game, container) {
        Object.keys(EDUCATION_DB).forEach(id => {
            const item = EDUCATION_DB[id];
            const isLearned = game.education[id];
            
            const card = document.createElement('div');
            card.className = `lifestyle-card ${isLearned ? 'owned' : ''}`;
            
            let reqText = '';
            if (Object.keys(item.req).length > 0) {
                reqText = `<div class="reqs">Треб: ${JSON.stringify(item.req).replace(/["{}]/g, '').replace(/:/g, ' ')}</div>`;
            }

            let costStr = '';
            if (item.currency === 'dollars') {
                costStr = item.cost + '$';
            } else {
                costStr = item.cost + '₽';
            }

            card.innerHTML = `
                <div class="card-header">
                    <span class="name">${item.name}</span>
                    <span class="cost">${item.cost > 0 ? costStr : 'Бесплатно'}</span>
                </div>
                <div class="desc">${item.desc}</div>
                ${reqText}
                <div class="effect-text">${item.text}</div>
                <button class="btn-action" ${isLearned ? 'disabled' : ''}>
                    ${isLearned ? 'Изучено' : 'Учиться'}
                </button>
            `;

            if (!isLearned) {
                const btn = card.querySelector('button');
                btn.onclick = () => this.learnEducation(game, id);
            }

            container.appendChild(card);
        });
    }

    static renderPropertyList(game, container) {
        Object.keys(PROPERTY_DB).forEach(id => {
            const item = PROPERTY_DB[id];
            const isOwned = game.property[id];

            const card = document.createElement('div');
            card.className = `lifestyle-card ${isOwned ? 'owned' : ''}`;
            
            let costStr = '';
            if (item.currency === 'dollars') {
                costStr = item.cost + '$';
            } else {
                costStr = item.cost + '₽';
            }

            let maintenanceText = '';
            if (item.maintenance) {
                // Assuming maintenance is in same currency as cost for now, or just default to rubles/dollars depending on item?
                // Usually maintenance is in rubles for local property, dollars for elite.
                // Let's assume maintenance is always in item currency for simplicity unless specified
                const currencySign = item.currency === 'dollars' ? '$' : '₽';
                maintenanceText = `<div class="maint">Содержание: -${item.maintenance}${currencySign}/мес</div>`;
            }

            card.innerHTML = `
                <div class="card-header">
                    <span class="name">${item.name}</span>
                    <span class="cost">${costStr}</span>
                </div>
                <div class="desc">${item.desc}</div>
                ${maintenanceText}
                <div class="effect-text">${item.text}</div>
                <button class="btn-action" ${isOwned ? 'disabled' : ''}>
                    ${isOwned ? 'Куплено' : 'Купить'}
                </button>
            `;

            if (!isOwned) {
                const btn = card.querySelector('button');
                btn.onclick = () => this.buyProperty(game, id);
            }

            container.appendChild(card);
        });
    }

    static learnEducation(game, id) {
        const item = EDUCATION_DB[id];
        
        // 1. Check Cost
        if (item.currency === 'dollars') {
            if (game.dollars < item.cost) {
                ui.log(`Не хватает долларов на обучение (${item.cost - game.dollars}$).`);
                return;
            }
            game.dollars -= item.cost;
        } else {
             if (game.money < item.cost) {
                ui.log(`Не хватает рублей на обучение (${item.cost - game.money}₽).`);
                return;
            }
            game.money -= item.cost;
        }

        // 2. Check Requirements (simplified)
        // TODO: Implement stats check
        
        // 3. Process
        game.education[id] = true;
        
        // Apply effects
        if (item.effect.mood) game.mood += item.effect.mood;
        // ... apply other stats ...

        ui.log(`Вы прошли курс: ${item.name}`);
        game.renderAll();
    }

    static buyProperty(game, id) {
        const item = PROPERTY_DB[id];

        if (item.currency === 'dollars') {
            if (game.dollars < item.cost) {
                ui.log(`Не хватает долларов на покупку (${item.cost - game.dollars}$).`);
                return;
            }
            game.dollars -= item.cost;
        } else {
            if (game.money < item.cost) {
                ui.log(`Не хватает рублей на покупку (${item.cost - game.money}₽).`);
                return;
            }
            game.money -= item.cost;
        }

        game.property[id] = true;

        if (item.bonus && item.bonus.mood) game.mood += item.bonus.mood;
        if (item.bonus && item.bonus.authority) {
            // game.authority += item.bonus.authority; // TODO add authority to game
        }

        ui.log(`Вы купили: ${item.name}`);
        game.renderAll();
    }
}
