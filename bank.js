import { ui } from './ui.js';
import { CONFIG } from './config.js';

export const Bank = {
    // Внутреннее состояние для расчета сложных процентов/статистики
    state: {
        deposit: 0 // Вклад
    },

    init(game) {
        if (!game.bank) {
            game.bank = {
                deposit: 0
            };
        }
    },

    // --- ОБМЕННИК ---
    getRates(game) {
        // Спред обменника
        const spread = CONFIG.BANK.SPREAD; // 5%
        const baseRate = game.exchangeRate;

        // Покупка: Банк продает игроку дороже
        const buyRate = Math.ceil(baseRate * (1 + spread));
        // Продажа: Банк покупает у игрока дешевле
        const sellRate = Math.floor(baseRate * (1 - spread));

        return { buy: buyRate, sell: sellRate };
    },

    buyDollars: (game) => {
        const amountInput = document.getElementById('exchange-amount');
        const amount = amountInput ? parseInt(amountInput.value) : 100;

        if (isNaN(amount) || amount <= 0) {
            ui.log("Банк: Некорректная сумма.");
            return;
        }

        const rates = Bank.getRates(game);
        const cost = rates.buy * amount;

        if (game.money >= cost) {
            game.money -= cost;
            game.dollars += amount;
            ui.log(`Обмен: Куплено ${amount}$ за ${cost}₽ (Курс: ${rates.buy})`);
            game.renderAll();
        } else {
            ui.log(`Не хватает рублей! (Нужно ${cost}₽)`);
        }
    },

    sellDollars: (game) => {
        const amountInput = document.getElementById('exchange-amount');
        const amount = amountInput ? parseInt(amountInput.value) : 100;

        if (isNaN(amount) || amount <= 0) {
             ui.log("Банк: Некорректная сумма.");
             return;
        }

        if (game.dollars >= amount) {
            const rates = Bank.getRates(game);
            const profit = rates.sell * amount;

            game.money += profit;
            game.dollars -= amount;
            ui.log(`Обмен: Продано ${amount}$ за ${profit}₽ (Курс: ${rates.sell})`);
            game.renderAll();
        } else {
            ui.log("Не хватает долларов!");
        }
    },

    // --- КРЕДИТЫ ---
    takeLoan: (game) => {
        // Лимит зависит от "рейтинга доверия" (пока просто от экономики)
        // 500$ * 100rub = 50000 limit
        const currentLimit = game.getRubCost(CONFIG.BANK.BASE_LIMIT);

        if (game.debt >= currentLimit) {
            ui.log(`Банк: Кредитный лимит (${currentLimit}₽) исчерпан.`);
            return;
        }

        // Берем фиксированную сумму или остаток до лимита
        let amount = CONFIG.BANK.LOAN_STEP; // 5000
        if (game.debt + amount > currentLimit) {
            amount = currentLimit - game.debt;
        }

        game.money += amount;
        game.debt += amount;
        ui.log(`Банк: Выдан кредит +${amount}₽. Не забудьте про 10%!`);
        game.renderAll();
    },

    repayLoan: (game) => {
        if (game.debt <= 0) {
            ui.log("Банк: У вас нет долгов!");
            return;
        }

        let amount = CONFIG.BANK.LOAN_STEP; // 5000
        if (game.debt < amount) amount = game.debt;

        if (game.money >= amount) {
            game.money -= amount;
            game.debt -= amount;
            ui.log(`Банк: Погашено ${amount}₽. Остаток долга: ${game.debt}₽`);
            game.renderAll();
        } else {
            ui.log(`Банк: Недостаточно средств для платежа (${amount}₽).`);
        }
    },

    // --- ДЕПОЗИТЫ ---
    makeDeposit: (game) => {
        const input = document.getElementById('deposit-amount');
        const amount = input ? parseInt(input.value) : 1000;

        if (isNaN(amount) || amount <= 0) return;

        if (game.money >= amount) {
            if (!game.bank) game.bank = { deposit: 0 };

            game.money -= amount;
            game.bank.deposit += amount;
            ui.log(`Вклад: Внесено ${amount}₽ на счет.`);
            game.renderAll();
        } else {
            ui.log("Недостаточно наличных.");
        }
    },

    withdrawDeposit: (game) => {
        const input = document.getElementById('deposit-amount');
        const amount = input ? parseInt(input.value) : 1000;

        if (!game.bank || !game.bank.deposit || game.bank.deposit < amount) {
            ui.log("Вклад: Недостаточно средств на счете.");
            return;
        }

        game.bank.deposit -= amount;
        game.money += amount;
        ui.log(`Вклад: Снято ${amount}₽.`);
        game.renderAll();
    },

    // --- ПРОЦЕССИНГ (ДЕНЬ/МЕСЯЦ) ---
    processDay: (game) => {
        // Начисление % по вкладу каждый день (сложный процент? нет, простой пока)
        if (game.bank && game.bank.deposit > 0) {
            const interest = Math.floor(game.bank.deposit * CONFIG.BANK.DEPOSIT_RATE); // 1%
            if (interest > 0) {
                game.bank.deposit += interest;
                // Можно не спамить в лог каждый день, или спамить
                // ui.log(`Банк: % по вкладу +${interest}₽`);
            }
        }
    },

    applyInterest: (game) => {
        // Ежемесячный платеж по кредиту
        if (game.debt > 0) {
            const interest = Math.ceil(game.debt * CONFIG.BANK.INTEREST_RATE);
            game.debt += interest;
            ui.log(`Банк: Начислены % по кредиту (+${interest}₽).`);

            // Коллекторы
            const limit = game.getRubCost(CONFIG.BANK.BASE_LIMIT);
            if (game.debt > limit * 1.5) {
                ui.log("КОЛЛЕКТОРЫ: Ваш долг продан 'браткам'...");
                // Тут можно триггернуть событие GameOver или потерю здоровья
            }
        }
    },

    // --- РЕНДЕР ---
    render: (game) => {
        if (!game.bank) game.bank = { deposit: 0 };

        const rates = Bank.getRates(game);

        // Табло
        const elBuy = document.getElementById('rate-buy');
        const elSell = document.getElementById('rate-sell');
        if (elBuy) elBuy.textContent = rates.buy.toFixed(2);
        if (elSell) elSell.textContent = rates.sell.toFixed(2);

        // Кредит
        const elDebt = document.getElementById('bank-debt-val');
        const elLimit = document.getElementById('bank-limit-val');
        if (elDebt) elDebt.textContent = `${game.debt} ₽`;

        const limit = game.getRubCost(CONFIG.BANK.BASE_LIMIT);
        if (elLimit) elLimit.textContent = `${limit} ₽`;

        // Депозит
        const elDep = document.getElementById('bank-deposit-val');
        if (elDep) elDep.textContent = `${game.bank.deposit} ₽`;
    }
};
