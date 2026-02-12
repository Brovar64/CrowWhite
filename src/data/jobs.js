export const ASSETS_DB = [
    {
        id: 'strength',
        name: 'Качалка',
        desc: 'Месячный абонемент. Дает Силу.',
        cost: 500, // Inflation
        req_item: 'strength',
        isInfo: false
    },
    {
        id: 'education',
        name: 'Курсы Менеджера',
        desc: 'Диплом о высшем (почти).',
        cost: 5000,
        req_item: 'education',
        isInfo: false
    },
    {
        id: 'car',
        name: 'ВАЗ-2109',
        desc: 'Вишневая девятка.',
        cost: 2000, // Changed to DOLLARS
        currency: 'dollars',
        req_item: 'car',
        isInfo: false
    },
    {
        id: 'jacket',
        name: 'Малиновый Пиджак',
        desc: 'Символ власти.',
        cost: 1000, // Changed to DOLLARS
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
    }
];

export const JOBS_DB = [
    {
        id: 'janitor',
        name: 'Дворник',
        base_salary: 15, // Base in dollars/points
        prestige: 1,
        desc: 'Метла, снег и свежий воздух. Никаких требований.',
        req: {},
        perk: { name: 'Находки', desc: 'Шанс найти мелочь (100₽) каждый день.' }
    },
    {
        id: 'loader',
        name: 'Грузчик',
        base_salary: 30,
        prestige: 5,
        desc: 'Тяжело, но платят сразу. Спина будет болеть.',
        req: { strength: true }, 
        perk: { name: 'Физкультура', desc: '+1 к Макс. Энергии.' }
    },
    {
        id: 'driver',
        name: 'Бомбила',
        base_salary: 60,
        prestige: 20,
        desc: 'Развоз пьяных клиентов по ночам.',
        req: { car: true },
        perk: { name: 'Мобильность', desc: 'Такси бесплатно (карта Такси не тратит денег).' }
    },
    {
        id: 'manager',
        name: 'Менеджер',
        base_salary: 120,
        prestige: 50,
        desc: 'Офис, кондиционер, пасьянс "Косынка".',
        req: { education: true, computer: true },
        perk: { name: 'Связи', desc: 'Банковский процент по вкладу выше (+5%).' }
    },
    {
        id: 'director',
        name: 'Директор "Рога и Копыта"',
        base_salary: 500,
        prestige: 100,
        desc: 'Малиновый пиджак и уважение.',
        req: { education: true, car: true, jacket: true },
        perk: { name: 'Неприкосновенность', desc: 'Иммунитет к наездам бандитов.' }
    }
];
