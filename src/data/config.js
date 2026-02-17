

export const CONFIG = {
    // Начальные параметры игрока
    START: {
        MONEY: 1000,
        DOLLARS: 0,
        DEBT: 0,
        EXCHANGE_RATE: 6, // 1$ = 6 rub (approx 1992 start)
        ENERGY: 3,
        MAX_ENERGY: 3,
        MOOD: 80
    },

    // Настройки экономики
    ECONOMY: {
        SALARY_LAG: 0.6,     // Индексация зарплат (0.6 = 60% от инфляции)
        LOCAL_INFLATION: 1.05, // Инфляция местных товаров
        TAX_BASE: 10,        // Базовый налог в $ (пересчитывается в рубли)
        BLACK_TUESDAY_CHANCE: 0.015, // Шанс обвала рубля
        VOLATILITY: 0.005, // High volatility (+/- 10%)
        INFLATION_BIAS: 1.000 // Daily 2% trend upwards (~80% monthly inflation)
    },

    // Настройки банка
    BANK: {
        BASE_LIMIT: 500,     // Базовый лимит кредита в $ (для расчета рублевого лимита)
        LOAN_STEP: 5000,     // Шаг взятия/погашения (фиксированный в рублях, можно менять)
        INTEREST_RATE: 0.02,   // Процентная ставка по кредиту (10% в месяц)
        DEPOSIT_RATE: 0.01,   // Процент по вкладу (1% в день)
        SPREAD: 0.05          // Спред обменника (5%)
    }
};
