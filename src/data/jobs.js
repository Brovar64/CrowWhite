export const ASSETS_DB = [
    {
        id: 'car',
        name: 'ВАЗ-2109',
        desc: 'Вишневая девятка. Нужна для работы таксистом.',
        cost: 2000, 
        currency: 'dollars',
        req_item: 'car',
        isInfo: false
    },
    {
        id: 'jacket',
        name: 'Малиновый Пиджак',
        desc: 'Символ власти. +100 к уважению.',
        cost: 1000, 
        currency: 'dollars',
        req_item: 'jacket',
        isInfo: false
    },
    {
        id: 'computer',
        name: 'Компьютер',
        desc: 'Соберите любой ПК во вкладке "Компьютер".',
        cost: 0,
        req_item: 'computer',
        isInfo: true
    },
    {
        id: 'garage',
        name: 'Гараж',
        desc: 'Свой угол. Нужен для автосервиса.',
        cost: 500,
        currency: 'dollars',
        req_item: 'garage',
        isInfo: false
    },
    {
        id: 'suit',
        name: 'Деловой Костюм',
        desc: 'Не малиновый, но приличный. Для депутатов.',
        cost: 300,
        currency: 'dollars',
        req_item: 'suit',
        isInfo: false
    }
];

export const JOBS_DB = [
    {
        id: 'janitor',
        name: 'Дворник',
        base_salary: 20, 
        energy: 1, // Easy physical
        prestige: 1,
        desc: 'Метла, снег и свежий воздух. Требуется: наличие рук.',
        req: {},
        statBonus: 'strength',
        statBonusAmount: 1,
        perk: { name: 'Находки', desc: 'Шанс найти мелочь (50-100₽) каждое утро.' }
    },
    {
        id: 'loader',
        name: 'Грузчик',
        base_salary: 40,
        energy: 2, // Hard physical
        prestige: 3,
        desc: 'Мешки с цементом сами себя не перенесут.',
        req: { strength: 1 }, 
        statBonus: 'strength',
        statBonusAmount: 1,
        perk: { name: 'Физкультура', desc: 'Бесплатная прокачка Силы со временем.' }
    },
    {
        id: 'watchman',
        name: 'Сторож',
        base_salary: 30,
        energy: 0, // Restores energy actually? Or just 0 cost.
        prestige: 2,
        desc: 'Спишь, а служба идет. Главное кроссворды не забыть.',
        req: {},
        perk: { name: 'Сон на работе', desc: 'Восстанавливает +1 Энергии в день.' }
    },
    {
        id: 'flyer',
        name: 'Раздача листовок',
        base_salary: 25,
        energy: 1,
        prestige: 2,
        desc: 'Мерзнешь у метро, пристаешь к людям.',
        req: { charisma: 1 },
        statBonus: 'charisma',
        statBonusAmount: 1,
        perk: { name: 'Коммуникабельность', desc: 'Медленно качает Харизму.' }
    },
    {
        id: 'kiosk_seller',
        name: 'Продавец в ларьке',
        base_salary: 50,
        energy: 2, // Long hours
        prestige: 5,
        desc: 'Сигареты, жвачки, пиво. Надо уметь считать сдачу.',
        req: { intel: 1, economy: 1 },
        statBonus: 'economy',
        statBonusAmount: 1,
        perk: { name: 'Левак', desc: 'Иногда можно продать "из-под полы" (+доход).' }
    },
    {
        id: 'driver',
        name: 'Бомбила',
        base_salary: 80,
        energy: 2, // Внимание на дороге
        prestige: 10,
        desc: 'Развоз пьяных клиентов по ночам. Рискованно.',
        req: { car: true, license: true },
        statBonus: 'tech',
        statBonusAmount: 1,
        perk: { name: 'Колеса', desc: 'Бесплатный проезд по городу (экономия времени/денег).' }
    },
    {
        id: 'video_admin',
        name: 'Админ видеосалона',
        base_salary: 70,
        energy: 1,
        prestige: 15,
        desc: 'Включать Рэмбо и собирать по рублю. Мечта.',
        req: { tech: 1 },
        statBonus: 'tech',
        statBonusAmount: 1,
        perk: { name: 'Киноман', desc: 'Высокое настроение (+Mood каждый день).' }
    },
    {
        id: 'market_trader',
        name: 'Челночник',
        base_salary: 100,
        energy: 2,
        prestige: 15,
        desc: 'Купи-продай на рынке. Турция, Польша, клетчатые сумки.',
        req: { charisma: 2, economy: 1 },
        statBonus: 'economy',
        statBonusAmount: 1,
        perk: { name: 'Торгаш', desc: 'Скидка 10% на все покупки вещей.' }
    },
    {
        id: 'currency_exchange',
        name: 'Меняла',
        base_salary: 150,
        energy: 2,
        prestige: 20,
        desc: '"Доллары, марки, покупка, продажа!"',
        req: { economy: 2, strength: 2 }, 
        statBonus: 'economy',
        statBonusAmount: 1,
        perk: { name: 'Курс', desc: 'Лучший курс обмена валюты в городе.' }
    },
    {
        id: 'bodyguard',
        name: 'Охранник/Вышибала',
        base_salary: 200,
        energy: 2,
        prestige: 30,
        desc: 'Кожаная куртка, рация, лицо кирпичом.',
        req: { strength: 4, boxing: true },
        statBonus: 'strength',
        statBonusAmount: 1,
        perk: { name: 'Крыша', desc: 'Меньше проблем с уличными гопниками.' }
    },
    {
        id: 'accountant',
        name: 'Бухгалтер',
        base_salary: 250,
        energy: 2,
        prestige: 40,
        desc: 'Сводить дебет с кредитом для серьезных людей.',
        req: { accounting: true, intel: 3, economy: 3 },
        statBonus: 'economy',
        statBonusAmount: 1,
        perk: { name: 'Белая касса', desc: 'Налоги меньше на 20%.' }
    },
    {
        id: 'reporter',
        name: 'Репортер',
        base_salary: 300,
        energy: 2,
        prestige: 50,
        desc: 'Скандалы, интриги, расследования. Газета "Спид-Инфо".',
        req: { english: true, charisma: 4 },
        statBonus: 'charisma',
        statBonusAmount: 1,
        perk: { name: 'Инсайд', desc: 'Узнаешь новости раньше всех (бонусы к акциям).' }
    },
    {
        id: 'bank_teller',
        name: 'Операционист в банке',
        base_salary: 350,
        energy: 2,
        prestige: 60,
        desc: 'Чисто, тепло, компьютер. Почти Европа.',
        req: { degree: 1, computer: true, economy: 2, intel: 4 },
        statBonus: 'economy',
        statBonusAmount: 1,
        perk: { name: 'Кредит', desc: 'Банковский лимит кредита х2.' }
    },
    {
        id: 'manager',
        name: 'Менеджер',
        base_salary: 120,
        energy: 2, // Mental stress
        prestige: 50,
        desc: 'Офис, кондиционер, пасьянс "Косынка".',
        req: { manager: true, computer: true, intel: 2, economy: 2 },
        statBonus: 'management',
        statBonusAmount: 1,
        perk: { name: 'Связи', desc: 'Банковский процент по вкладу выше (+5%).' }
    },
    {
        id: 'factory_manager',
        name: 'Нач. Цеха',
        base_salary: 500,
        energy: 3,
        prestige: 70,
        desc: 'Управлять работягами и воровать детали вагонами.',
        req: { management: true, tech: 2, authority: 3 },
        statBonus: 'management',
        statBonusAmount: 1,
        perk: { name: 'Несуна', desc: 'Периодически приносит домой ценный "хлам".' }
    },
    {
        id: 'director',
        name: 'Директор Фирмы',
        base_salary: 1000,
        energy: 3, // High stress
        prestige: 80,
        desc: 'Свой кабинет, секретарша, малиновый пиджак.',
        req: { degree: 1, jacket: true, management: 3, authority: 5 },
        statBonus: 'management',
        statBonusAmount: 1,
        perk: { name: 'Босс', desc: 'Пассивный доход от "инвестиций" (непонятно откуда).' }
    },
    {
        id: 'oligarch_driver',
        name: 'Личный водитель',
        base_salary: 1500,
        energy: 2,
        prestige: 75,
        desc: 'Возить очень важного папика на Мерседесе.',
        req: { car: true, license: true, driver_exp: true, authority: 5 },
        statBonus: 'authority',
        statBonusAmount: 1,
        perk: { name: 'Случайный свидетель', desc: 'Иногда перепадают очень крупные чаевые в $.' }
    },
    {
        id: 'deputy_assist',
        name: 'Пом. Депутата',
        base_salary: 2000,
        energy: 3,
        prestige: 90,
        desc: 'Носить портфель, решать вопросики, пилить бюджет.',
        req: { law: true, charisma: 5, suit: true },
        statBonus: 'authority',
        statBonusAmount: 5,
        perk: { name: 'Неприкосновенность', desc: 'Иммунитет к арестам.' }
    },
    {
        id: 'tv_star',
        name: 'Ведущий "Поле Чудес"',
        base_salary: 5000,
        energy: 3,
        prestige: 100,
        desc: 'Вращайте барабан! Вся страна вас знает.',
        req: { charisma: 8, fame: true },
        statBonus: 'charisma',
        statBonusAmount: 5,
        perk: { name: 'Звезда', desc: 'Все услуги (врачи, магазины) дешевле или бесплатно.' }
    }
];
