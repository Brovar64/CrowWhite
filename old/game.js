import { ui } from './ui.js';
import { CARDS_DB } from './data.js';
import { Cards } from './cards.js';
import { Calendar } from './calendar.js';
import { Stock } from './stock.js';
import { Bank } from './bank.js';
import { Jobs } from './jobs.js';
import { PcBuild } from './pc.js';
import { Business } from './business.js';
import { Lifestyle } from './lifestyle.js';
import { CONFIG } from './config.js';

class Game {
    constructor() {
        this.money = CONFIG.START.MONEY;
        this.dollars = CONFIG.START.DOLLARS;
        this.exchangeRate = CONFIG.START.EXCHANGE_RATE;
        this.debt = CONFIG.START.DEBT;

        // Settings for economy
        this.economy = {
            salaryLag: CONFIG.ECONOMY.SALARY_LAG,
            localInflation: CONFIG.ECONOMY.LOCAL_INFLATION
        };

        this.energy = CONFIG.START.ENERGY;
        this.maxEnergy = CONFIG.START.MAX_ENERGY;
        this.mood = CONFIG.START.MOOD;

        this.job = null; // Current job
        this.jobList = Jobs.getJobs(); // Get all jobs to render
        this.inventory = { // Requirements items
             'education': false,
             'car': false,
             'computer': false,
             'strength': false,
             'jacket': false
        };

        this.businesses = []; // Owned businesses

        this.day = 1;
        this.currentMonth = 1;
        this.dayEvents = Calendar.generateMonthEvents(); // Карта событий на месяц

        this.stocks = [
            { id: 'oil', name: 'Нефть', price: 10000, owned: 0 },
            { id: 'gold', name: 'Золото', price: 5000, owned: 0 },
            { id: 'mmm', name: 'МММ', price: 1000, owned: 0 }
        ];

        this.pcBuild = { // PC Config
            cpu: null,
            gpu: null,
            hdd: null,
            monitor: null
        };

        // ROGUELITE: Колода и Рука
        this.deck = Object.keys(CARDS_DB); // Колода теперь просто все доступные карты
        this.hand = [];
        this.activeBuffs = [];

        // LIFESTYLE
        this.education = {}; // { 'id': true }
        this.property = {};  // { 'id': true }

        this.init();
    }

    init() {
        this.drawHand(3);
        this.maxEnergy = 3;
        PcBuild.init(this); // Init PC
        Bank.init(this);
        this.renderAll();

        document.getElementById('btn-roll').addEventListener('click', () => this.makeTurn());
    }

    // --- ECONOMY HELPERS ---
    getRubCost(baseCost) {
        // Цена импортных товаров (1 к 1 с курсом)
        return Math.floor(baseCost * this.exchangeRate);
    }

    getLocalCost(baseCost) {
        // Цена местных товаров (растет медленнее)
        return Math.floor(baseCost * this.exchangeRate * this.economy.localInflation);
    }

    getSalary(baseSalary) {
        // Зарплата (сильно отстает от инфляции)
        return Math.floor(baseSalary * this.exchangeRate * this.economy.salaryLag);
    }

    // --- ЛОГИКА КАРТ ---
    drawHand(count) {
        // Лимит руки - 3 карты
        const limit = 3;
        const freeSlots = limit - this.hand.length;

        if (freeSlots <= 0) {
            ui.log("Рука полна! Карты сгорели.");
            return; // Больше нельзя брать
        }

        // Берем не больше, чем есть места
        const toDraw = Math.min(count, freeSlots);
        if (toDraw < count) {
             ui.log(`Места только для ${toDraw} карт.`);
        }

        const deckKeys = Object.keys(CARDS_DB); // Если колода это ключи

        for(let i=0; i<toDraw; i++) {
            // Берем случайную карту из полной базы (как бы бесконечная колода пока что)
            const idx = Math.floor(Math.random() * deckKeys.length);
            this.hand.push(deckKeys[idx]);
        }
        Cards.renderHand(this); // Обновим руку через модуль
    }

    playCard(cardId, index) {
        Cards.playCard(this, cardId, index); // Делегируем модулю
    }

    applyCardEffect(card) {
        Cards.applyEffect(this, card); // Делегируем
    }

    // --- ХОД И ДВИЖЕНИЕ ---
    makeTurn() {
        // Обычный бросок кубика
        const roll = Math.floor(Math.random() * 6) + 1;
        this.movePlayer(roll);
    }

        movePlayer(steps) {
        // --- Mood Decay ---
        // Жизнь в 90-е тяжелая, настроение падает каждый день
        this.mood -= 5;
        if (this.mood < 0) this.mood = 0;

        // Penalty Check
        if (this.mood < 30) {
            if (this.maxEnergy > 1) ui.log("Депрессия... Сил нет.");
            this.maxEnergy = 1; // Жесткий штраф
        } else if (this.mood < 60) {
            if (this.maxEnergy > 2) ui.log("Настроение паршивое.");
            this.maxEnergy = 2;
        } else {
             // Возвращаем норму (если работа не дает бонусов)
             this.maxEnergy = (this.job && this.job.id === 'loader') ? 4 : 3;
        }

        // 1. Анимация кубика
        const dice = document.getElementById('dice-visual');
        dice.textContent = ['⚀','⚁','⚂','⚃','⚄','⚅'][steps-1] || steps;

        // 2. Расчет перемещения
        let newDay = this.day + steps;
        let isNewMonth = false;

        // 3. Ресурсы и Бонусы
        let cardsToAdd = 0;

        // Обработка перехода месяца
        if (newDay > 30) {
            newDay = newDay - 30; // Перенос остатка дней (32 -> 2)
            this.currentMonth++;
            isNewMonth = true;

            // --- Новый Месяц ---
            this.money -= 100;

            // Salary
            // Calculate Salary
            const salary = this.job ? this.getSalary(this.job.base_salary) : 0;
            if (this.job) {
                this.money += salary;
                ui.log(`Зарплата (${this.job.name}): +${salary}₽`);
            }

            this.energy = this.maxEnergy; // Полное восстановление
            this.dayEvents = Calendar.generateMonthEvents();

            ui.log(`=== МЕСЯЦ ${this.currentMonth} ===`);
            // Tax: Base 10$, localized
            const tax = this.getRubCost(CONFIG.ECONOMY.TAX_BASE);
            ui.log(`Налоги (${tax}₽) оплачены.`);
            this.money -= tax;

            Bank.applyInterest(this); // Начисляем проценты по кредиту

            cardsToAdd += 3; // Бонус месяца
            ui.log("Бонус месяца: +3 Карты!");
        } else {
            // --- Обычный ход ---
            // Восстановление энергии (+1)
            if (this.energy < this.maxEnergy) this.energy++;

            // Недельный бонус (если попали на кратный 7 день)
            if (newDay % 7 === 0) {
                cardsToAdd += 1;
                ui.log("Недельный бонус: +1 Карта!");
            }
        }

        // Присваиваем новый день
        this.day = newDay;

        // Job Daily Perk
        if (this.job) {
             if (this.job.id === 'janitor') {
                 if (Math.random() < 0.3) { // 30% chance
                     const find = this.getLocalCost(0.1); // ~10 rub at start
                     this.money += find;
                     ui.log(`Дворник: Нашел ${find}₽ в снегу!`);
                 }
             }
        }

        // Выдача карт
        if (cardsToAdd > 0) {
            this.drawHand(cardsToAdd);
        }

        // 4. События и Рынок
        this.processEvent();
        this.marketFluctuation();
        Business.processDay(this);
        Bank.processDay(this); // Начисление % по вкладам

        // 5. Рендер всего
        this.renderAll();
    }

    processEvent() {
        Calendar.processEvent(this);
    }

    generateMonthEvents() {
        return Calendar.generateMonthEvents();
    }

    // --- ХОРОШИЕ СОБЫТИЯ (GOOD) ---
    marketFluctuation() {
        Stock.marketFluctuation(this.stocks);
        // Currency Fluctuation
        const change = 1 + (Math.random() - 0.45) * 0.2; // Tendency to grow
        this.exchangeRate = Math.floor(this.exchangeRate * change);
        if(this.exchangeRate < 10) this.exchangeRate = 10;

        // Inflation Event Check (Black Tuesday) - low chance
        if (Math.random() < CONFIG.ECONOMY.BLACK_TUESDAY_CHANCE) {
             ui.log("ЧЕРНЫЙ ВТОРНИК! Рубль обвалился!");
             this.money = Math.floor(this.money / 2);
             this.exchangeRate = Math.floor(this.exchangeRate * 2);
        }
    }

    // --- РЕНДЕР ---
    renderAll() {
        document.getElementById('money-val').textContent = this.money + ' ₽';
        document.getElementById('dollars-val').textContent = this.dollars + ' $';
        document.getElementById('energy-val').textContent = `⚡${this.energy}/${this.maxEnergy} | 😊${this.mood}%`;
        document.getElementById('day-num').textContent = this.day;

        // Исправлен статический месяц
        const m = document.getElementById('month-num');
        if(m) m.textContent = this.currentMonth;

        this.renderCalendar();
        this.renderHand();
        this.renderStocks();
        this.renderBank();
        this.renderJobs(); // Render jobs tab
        this.renderBusiness(); // Render Business tab
        this.renderPc(); // Render PC tab
        this.renderLifestyle(); // Render Lifestyle
    }

    renderLifestyle() {
        Lifestyle.render(this);
    }

    renderBusiness() {
        Business.render(this);
    }

    renderPc() {
        PcBuild.render(this);
    }

    buyBusiness(id) {
        Business.buyBusiness(this, id);
    }

    buyAsset(id) {
        Jobs.buyAsset(this, id);
    }

    buyPcPart(type, id) {
        PcBuild.buyPart(this, type, id);
    }

    buySoftware(id) {
        PcBuild.buySoftware(this, id);
    }

    doPcTask(id) {
        PcBuild.doTask(this, id);
    }

    togglePcTab(tab) {
        PcBuild.toggleTab(tab);
    }

    connectBbs(id) {
        PcBuild.connectBbs(this, id);
    }

    disconnectBbs() {
        PcBuild.disconnectBbs();
    }

    bbsAction(idx) {
        PcBuild.bbsAction(this, idx);
    }

    renderJobs() {
        Jobs.render(this);
    }

        applyForJob(id) {
        const oldJob = this.job ? this.job.id : null;

        // Try to apply
        const result = Jobs.apply(this, id);

        if (result) {
            ui.log(`Вы устроились на работу: ${this.job.name}`);

            // Recalculate stats based on new job
            if (this.job.id === 'loader') {
                this.maxEnergy = 4;
            } else {
                this.maxEnergy = 3;
            }

            if (this.job.id === 'loader' && oldJob !== 'loader') {
                 ui.log('Ваша выносливость повысилась (4⚡)!');
            } else if (oldJob === 'loader' && this.job.id !== 'loader') {
                 ui.log('Спина отдыхает, выносливость в норме (3⚡).');
                 if (this.energy > this.maxEnergy) this.energy = this.maxEnergy;
            }

            this.renderAll();
        } else {
            ui.log('Не удалось устроиться (нет требований или доступ закрыт).');
        }
    }

    buyDollars() {
        Bank.buyDollars(this);
    }

    sellDollars() {
        Bank.sellDollars(this);
    }

    renderBank() {
        Bank.render(this);
    }

    takeLoan() {
        Bank.takeLoan(this);
    }

    repayLoan() {
        Bank.repayLoan(this);
    }

    makeDeposit() {
        Bank.makeDeposit(this);
    }

    withdrawDeposit() {
        Bank.withdrawDeposit(this);
    }

    renderHand() {
        Cards.renderHand(this);
    }

    renderCalendar() {
        Calendar.render(this.day, this.dayEvents);
    }

    renderStocks() {
        Stock.render(this.stocks, this);
    }

    tradeStock(type) {
        Stock.trade(this, type);
    }
}

window.onload = () => { window.game = new Game(); window.ui = ui; };
