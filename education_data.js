export const EDUCATION_DB = {
    'street_life': { 
        name: 'Уроки улиц', 
        desc: 'Бесплатный курс выживания. Учит бегать и не отсвечивать.', 
        cost: 0, 
        currency: 'rub',
        req: {},
        effect: { mood: -5, energy_max: 0 },
        text: 'Теперь ты знаешь, в каком подъезде лучше не ссать.'
    },
    'gym_basement': { 
        name: 'Качалка "Титан"', 
        desc: 'Тягаем железо под шансон. +Сила.', 
        cost: 50, 
        currency: 'rub',
        req: {},
        effect: { strength: 1 },
        text: 'Бицуха растет, интеллект падает.'
    },
    'boxing': { 
        name: 'Секция Бокса', 
        desc: 'Тренер Михалыч ставит удар.', 
        cost: 150, 
        currency: 'rub',
        req: { strength: 1 },
        effect: { authority: 5 },
        text: 'Теперь ты можешь аргументировать свою позицию кулаками.'
    },
    'drive_school': { 
        name: 'Автошкола ДОСААФ', 
        desc: 'Права категории B. Нужны для работы водителем.', 
        cost: 300, 
        currency: 'rub',
        req: {},
        effect: { license: true },
        text: 'Инструктор орал, но права ты получил.'
    },
    'eng_cassette': { 
        name: 'Английский на кассетах', 
        desc: 'Ешко. Ландан из зе кэпитал.', 
        cost: 200, 
        currency: 'rub',
        req: {},
        effect: { intel: 1 },
        text: 'Do you speak English? A little bit.'
    },
    'ptu_mech': { 
        name: 'ПТУ №9 (Механик)', 
        desc: 'Учимся чинить Жигули кувалдой.', 
        cost: 0, 
        currency: 'rub',
        req: {},
        effect: { skill_mech: 1 },
        text: 'Диплом синий, а лицо красное.'
    },
    'courses_bookkeeping': { 
        name: 'Курсы Бухгалтеров', 
        desc: 'Счеты, арифмометр и двойная запись.', 
        cost: 500, 
        currency: 'rub',
        req: { intel: 1 },
        effect: { skill_eco: 1 },
        text: 'Дебет с кредитом вроде сходится.'
    },
    'dale_carnegie': { 
        name: 'Книги Карнеги', 
        desc: 'Как перестать беспокоиться и начать жить.', 
        cost: 100, 
        currency: 'rub',
        req: {},
        effect: { charisma: 2 },
        text: 'Ты улыбаешься людям, они думают, что ты дурачок.'
    },
    'karate': { 
        name: 'Видеосалон: Каратэ', 
        desc: 'Изучение приемов по фильмам с Брюсом Ли.', 
        cost: 50, 
        currency: 'rub',
        req: { strength: 2 },
        effect: { authority: 10 },
        text: 'Кийя! Главное ногу не потянуть.'
    },
    'tech_school': { 
        name: 'Техникум Связи', 
        desc: 'Паяем схемы, воруем кабель.', 
        cost: 0, 
        currency: 'rub',
        req: { intel: 2 },
        effect: { skill_tech: 2 },
        text: 'Теперь ты знаешь, как бесплатно звонить по межгороду.'
    },
    'fake_diploma': { 
        name: 'Диплом в переходе', 
        desc: 'МГУ, Оксфорд, Сорбонна - любая печать.', 
        cost: 1000, 
        currency: 'dollars',
        req: { charisma: 2 },
        effect: { fake_degree: true },
        text: 'Выглядит как настоящий, пахнет типографией и обманом.'
    },
    'management_courses': { 
        name: 'Школа Менеджеров', 
        desc: 'Учат носить пиджак и делать важное лицо.', 
        cost: 1500, 
        currency: 'dollars',
        req: { intel: 2 },
        effect: { skill_management: 1 },
        text: 'Ты теперь "Эффективный менеджер".'
    },
    'law_corres': { 
        name: 'Юридический (Заочно)', 
        desc: 'Для тех, кто хочет решать вопросики по закону.', 
        cost: 2000, 
        currency: 'dollars',
        req: { intel: 3 },
        effect: { skill_law: 1 },
        text: 'Закон - что дышло.'
    },
    'harvard_fax': { 
        name: 'Гарвард по факсу', 
        desc: 'Дистанционное обучение для элиты.', 
        cost: 5000, 
        currency: 'dollars',
        req: { intel: 4, eng_lang: true },
        effect: { prestige: 100 },
        text: 'Ты теперь almost American.'
    },
    'life_academy': { 
        name: 'Академия Жизни', 
        desc: 'Полное познание дзен через 90-е.', 
        cost: 10000, 
        currency: 'dollars',
        req: { authority: 50 },
        effect: { guru: true },
        text: 'Ты понял жизнь, и больше не спешишь.'
    }
};
