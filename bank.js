import { ui } from './ui.js';
import { CONFIG } from './config.js';

export const Bank = {
    // These now serve as baseline references or initial configs
    MAX_LOAN: 50000,
    STEP: CONFIG.BANK.LOAN_STEP,
    RATE: CONFIG.BANK.INTEREST_RATE,

    takeLoan: (game) => {
        // Recalculate dynamic limit based on current economy
        const currentLimit = game.getRubCost(CONFIG.BANK.BASE_LIMIT); // e.g. 500$ * rate

        if (game.debt >= currentLimit) {
            ui.log(`Банк: Кредитный лимит (${currentLimit}₽) исчерпан.`);
            return;
        }
        
        // Не даем взять больше лимита
        let amount = Bank.STEP;
        // Adjust step if needed? For now keep fixed step or dynamic?
        // Let's make step dynamic too (e.g. 50$)
        const dynamicStep = game.getRubCost(50);
        amount = dynamicStep;

        if (game.debt + amount > currentLimit) {
            amount = currentLimit - game.debt;
        }

        if (amount <= 0) {
             ui.log("Банк: Лимит исчерпан.");
             return;
        }

        game.money += amount;
        game.debt += amount;
        ui.log(`Банк: Выдан кредит +${amount}₽.`);
        game.renderAll();
    },

    repayLoan: (game) => {
        if (game.debt <= 0) {
            ui.log("Банк: У вас нет долгов!");
            return;
        }

        const dynamicStep = game.getRubCost(50);
        let amount = dynamicStep;

        if (game.debt < amount) amount = game.debt;

        if (game.money < amount) {
            ui.log(`Банк: Недостаточно средств (нужно ${amount}₽).`);
            return;
        }

        game.money -= amount;
        game.debt -= amount;
        ui.log(`Банк: Погашено ${amount}₽. Долг: ${game.debt}₽`);
        game.renderAll();
    },

    buyDollars: (game) => {
        const cost = game.exchangeRate * 100;
        if (game.money >= cost) {
            game.money -= cost;
            game.dollars += 100;
            ui.log(`Обмен: Куплено 100$ за ${cost}₽`);
            game.renderAll();
        } else {
            ui.log(`Не хватает рублей! (Нужно ${cost}₽)`);
        }
    },

    sellDollars: (game) => {
        if (game.dollars >= 100) {
            const profit = game.exchangeRate * 100;
            game.money += profit;
            game.dollars -= 100;
            ui.log(`Обмен: Продано 100$ за ${profit}₽`);
            game.renderAll();
        } else {
            ui.log("Не хватает долларов!");
        }
    },

    applyInterest: (game) => {
        if (game.debt > 0) {
            const interest = Math.ceil(game.debt * Bank.RATE);
            game.debt += interest;
            ui.log(`Банк: Начислены проценты (${Bank.RATE*100}%): +${interest}₽ к долгу.`);

            // Если долг превысил критическую массу (dynamic)
            const currentLimit = game.getRubCost(CONFIG.BANK.BASE_LIMIT);
            if (game.debt > currentLimit * 1.5) {
                ui.log("КОЛЛЕКТОРЫ: Ваш долг слишком велик! Ждите гостей...");
            }
        }
    },
    
    render: (game) => {
        const debtEl = document.getElementById('debt-val');
        if (debtEl) {
            debtEl.textContent = `${game.debt} ₽`;
            if (game.debt > 0) debtEl.parentNode.classList.add('warning');
            else debtEl.parentNode.classList.remove('warning');
        }
        
        // Обновляем инфо в табе банка
        const infoEl = document.getElementById('bank-info-txt');
        const currentLimit = game.getRubCost(CONFIG.BANK.BASE_LIMIT);

        if (infoEl) {
            const free = Math.max(0, currentLimit - game.debt);
            infoEl.textContent = `Доступно: ${free}₽ / Лимит: ${currentLimit}₽`;
        }

        const rateEl = document.getElementById('bank-rate');
        if(rateEl) {
            rateEl.textContent = game.exchangeRate;
        }
    }
};
