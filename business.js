import { ui } from './ui.js';
import { BUSINESS_DB } from './business_data.js';

export class Business {
    static init(game) {
        if (!game.businesses) {
            game.businesses = []; // Array of owned businesses { id, type, name, income, level, risk, protection }
        }
    }

    static processDay(game) {
        if (!game.businesses) return;

        let totalIncome = 0;
        let totalRisk = 0;

        game.businesses.forEach(biz => {
            const data = BUSINESS_DB[biz.type];
            if (data) {
                totalIncome += data.income;
                totalRisk += data.risk;
            }
        });

        // Add daily income
                  if (totalIncome > 0) {
              game.money += totalIncome;
              ui.log(`Бизнес: +${totalIncome}₽`);
          }

        // Racket check (Weekly check or random?)
        // Spec says: "Раз в неделю приходят бандиты"
        // Let's check if it's a specific day or random chance increased by risk
        if (game.day % 7 === 5 && game.businesses.length > 0) { // Friday is Racket day? Or just every 7th day
             this.triggerRacket(game, totalRisk);
        }
    }

    static triggerRacket(game, totalRisk) {
        // Base chance is low, adds with risk
        // Actually, if "Раз в неделю", it means it happens.
        // The *severity* or *interest* depends on risk.
        
        ui.log(`❗ БРАТКИ! Интерес: ${totalRisk}`);
        
        // Show modal or simple choice via buttons in log/ui?
        // Since we don't have a modal system yet, let's use a "Racket Event" state or just log it and auto-deduct if no protection?
        // Spec: "Выбор: Платить дань, нанять охрану, связи".
        // Let's simplistic approach: Automatic for now, or add a "Business" tab alert.
        
        // For MVP: Simple logic. 
        // 1. If has "Roof" (buff), ignore.
        // 2. If no Roof, pay automatic tax (loss) or get damaged.
        
        const hasRoof = game.activeBuffs.find(b => b.effect === 'shield'); // Generic shield buff

        if (hasRoof) {
            ui.log('Ваша "Крыша" (или охрана) разрулила вопросы с братками.');
            // Remove buff if it's single use?
            // In cards.js 'roof_1' says "Игнор 1 плохого события". 
            // We should probably consume it here.
            const idx = game.activeBuffs.indexOf(hasRoof);
            if (idx > -1) {
                 game.activeBuffs.splice(idx, 1);
                 ui.log('Крыша отработала свое (бафф снят).');
            }
        } else {
             // Pay up!
             // Tribute is usually a chunk of income or fixed amount based on risk.
             // Снизим базовую ставку, чтобы не было слишком жестко
             const tribute = totalRisk * 25;

               if (game.money >= tribute) {
      game.money -= tribute;
      ui.log(`Пришлось отстегнуть браткам: -${tribute}₽`);
  } else {
      game.money = 0;
      ui.log(`Братки забрали всё из кассы! (0₽)`);
      // Maybe damage business?
  }
        }
    }

    static buyBusiness(game, typeId) {
        const bizData = BUSINESS_DB[typeId];
        if (!bizData) return;

        if (bizData.currency === 'dollars') {
            if (game.dollars >= bizData.cost) {
                game.dollars -= bizData.cost;
                game.businesses.push({
                    id: Date.now(),
                    type: typeId,
                    name: bizData.name
                });
                ui.log(`Куплен бизнес: ${bizData.name}`);
                game.renderAll();
            } else {
                 ui.log('Не хватает долларов на бизнес!');
            }
        } else {
            if (game.money >= bizData.cost) {
                game.money -= bizData.cost;
                game.businesses.push({
                    id: Date.now(),
                    type: typeId,
                    name: bizData.name
                });
                ui.log(`Куплен бизнес: ${bizData.name}`);
                game.renderAll();
            } else {
                ui.log('Не хватает денег на бизнес!');
            }
        }
    }

    static render(game) {
        const container = document.getElementById('tab-business');
        if (!container) return; // Tab might not exist in HTML yet

        container.innerHTML = '';

        // 1. Shop Section
        const shopDiv = document.createElement('div');
        shopDiv.className = 'business-shop';
        shopDiv.innerHTML = '<h3>Купить бизнес</h3>';
        
        Object.values(BUSINESS_DB).forEach(biz => {
            const currencySign = biz.currency === 'dollars' ? '$' : '₽';
            const item = document.createElement('div');
              item.className = 'shop-item';
  item.innerHTML = `
      <div class="name">${biz.name}</div>
      <div class="cost">${biz.cost}${currencySign}</div>
      <div class="income">Доход: ${biz.income}₽/день</div>
      <div class="risk">Риск: ${biz.risk}</div>
      <button onclick="game.buyBusiness('${biz.id}')">Купить</button>
  `;
  shopDiv.appendChild(item);
        });
        container.appendChild(shopDiv);

        // 2. Owned Section
        const ownedDiv = document.createElement('div');
        ownedDiv.className = 'business-owned';
        ownedDiv.innerHTML = '<h3>Ваши активы</h3>';

        if (!game.businesses || game.businesses.length === 0) {
            ownedDiv.innerHTML += '<div>Нет бизнеса. Работай на дядю...</div>';
        } else {
            game.businesses.forEach(b => {
                const bData = BUSINESS_DB[b.type];
                                  const div = document.createElement('div');
                  div.className = 'owned-item';
                  div.textContent = `${b.name} (Доход: ${bData.income}₽)`;
                  ownedDiv.appendChild(div);
              });
        }
        container.appendChild(ownedDiv);
    }
}
