import { ui } from './ui.js';

export const Bank = {
    MAX_LOAN: 5000,
    STEP: 500,
    RATE: 0.1, // 10%

    takeLoan: (game) => {
        if (game.debt >= Bank.MAX_LOAN) {
            ui.log("Банк: Кредитный лимит (5000$) исчерпан.");
            return;
        }
        
        // Не даем взять больше лимита
        let amount = Bank.STEP;
        if (game.debt + amount > Bank.MAX_LOAN) {
            amount = Bank.MAX_LOAN - game.debt;
        }

        game.money += amount;
        game.debt += amount;
        ui.log(`Банк: Выдан кредит +${amount}$.`);
        game.renderAll();
    },

    repayLoan: (game) => {
        if (game.debt <= 0) {
            ui.log("Банк: У вас нет долгов!");
            return;
        }

        // Пытаемся отдать 500 или весь остаток долга
        let amount = Bank.STEP;
        if (game.debt < amount) amount = game.debt;

        if (game.money < amount) {
            ui.log(`Банк: Недостаточно средств (нужно ${amount}$).`);
            return;
        }

        game.money -= amount;
        game.debt -= amount;
        ui.log(`Банк: Погашено ${amount}$. Долг: ${game.debt}$`);
        game.renderAll();
    },

    applyInterest: (game) => {
        if (game.debt > 0) {
            const interest = Math.ceil(game.debt * Bank.RATE);
            game.debt += interest;
            ui.log(`Банк: Начислены проценты (10%): +${interest}$ к долгу.`);
            
            // Если долг превысил критическую массу
            if (game.debt > Bank.MAX_LOAN * 1.5) {
                ui.log("КОЛЛЕКТОРЫ: Ваш долг слишком велик! Ждите гостей...");
            }
        }
    },
    
    render: (game) => {
        const debtEl = document.getElementById('debt-val');
        if (debtEl) {
            debtEl.textContent = `${game.debt} $`;
            // Можно добавить класс warning если долг есть
            if (game.debt > 0) debtEl.parentNode.classList.add('warning');
            else debtEl.parentNode.classList.remove('warning');
        }
        
        // Обновляем инфо в табе банка
        const infoEl = document.getElementById('bank-info-txt');
        if (infoEl) {
            const free = Bank.MAX_LOAN - game.debt;
            infoEl.textContent = `Доступно: ${free}$ / Лимит: ${Bank.MAX_LOAN}$`;
        }
    }
};
