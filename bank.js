import { ui } from './ui.js';

export const Bank = {
    MAX_LOAN: 50000,
    STEP: 5000,
    RATE: 0.1, // 10%

    takeLoan: (game) => {
        if (game.debt >= Bank.MAX_LOAN) {
            ui.log("Банк: Кредитный лимит (50000₽) исчерпан.");
            return;
        }
        
        // Не даем взять больше лимита
        let amount = Bank.STEP;
        if (game.debt + amount > Bank.MAX_LOAN) {
            amount = Bank.MAX_LOAN - game.debt;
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

        // Пытаемся отдать 5000 или весь остаток долга
        let amount = Bank.STEP;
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
            ui.log(`Банк: Начислены проценты (10%): +${interest}₽ к долгу.`);

            // Если долг превысил критическую массу
            if (game.debt > Bank.MAX_LOAN * 1.5) {
                ui.log("КОЛЛЕКТОРЫ: Ваш долг слишком велик! Ждите гостей...");
            }
        }
    },
    
    render: (game) => {
        const debtEl = document.getElementById('debt-val');
        if (debtEl) {
            debtEl.textContent = `${game.debt} ₽`;
            // Можно добавить класс warning если долг есть
            if (game.debt > 0) debtEl.parentNode.classList.add('warning');
            else debtEl.parentNode.classList.remove('warning');
        }
        
        // Обновляем инфо в табе банка
        const infoEl = document.getElementById('bank-info-txt');
        // Bank limit is also inflated
        const limit = game.getSalary(500); // Dynamic limit based on salary index
        Bank.MAX_LOAN = limit;

        if (infoEl) {
            const free = Bank.MAX_LOAN - game.debt;
            infoEl.textContent = `Доступно: ${free}₽ / Лимит: ${Bank.MAX_LOAN}₽`;
        }

        const rateEl = document.getElementById('bank-rate');
        if(rateEl) {
            rateEl.textContent = game.exchangeRate;
        }
    }
};
