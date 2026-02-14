export const BUSINESS_DB = {
    'kiosk': { 
        id: 'kiosk',
        name: 'Ларек с шаурмой', 
        cost: 3000,
        currency: 'rub',
        income: 150,
        risk: 1,
        desc: 'Простой доход. Браткам не очень интересен.'
    },
    'video': { 
        id: 'video',
        name: 'Видеосалон', 
        cost: 1000,
        currency: 'dollars',
        income: 400,
        risk: 3,
        desc: 'Фильмы с гнусавым переводом. Привлекает внимание.'
    },
    'exchange': { 
        id: 'exchange',
        name: 'Обменник', 
        cost: 3000,
        currency: 'dollars',
        income: 1200,
        risk: 5,
        desc: 'Валютные операции. Очень опасно без крыши.'
    }
};

export const RACKET_EVENTS = {
    'pay': { name: 'Заплатить дань', desc: 'Потерять недельный доход.', costType: 'money' },
    'security': { name: 'Охрана', desc: 'Нанять чоповцев (-500₽). Шанс 80%.', cost: 500 },
    'police': { name: 'Милиция', desc: 'Сдать бандитов. Нужны связи (Милиционер).', req: 'police_friend' }, // Placeholder requirement
    'fight': { name: 'Стрелка', desc: 'Попробовать отбиться силой. Нужна "Сила".', req: 'strength' }
};
