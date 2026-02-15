export const EDUCATION_DB = {
    'street': { 
        id: 'street',
        name: 'Уроки Улиц', 
        desc: 'Бесплатный курс выживания. Учит бегать, не отсвечивать и бить первым.', 
        cost: 0, 
        currency: 'rub',
        req: {},
        stats: { strength: 1, authority: 1 },
        perk: { code: 'street_smart', name: 'Чуйка', desc: 'Шанс 10% избежать гоп-стопа.' }
    },
    'gym': { 
        id: 'gym',
        name: 'Качалка "Любер"', 
        desc: 'Тягаем железо под шансон. Запах пота и анаболиков.', 
        cost: 50, 
        currency: 'rub', 
        req: {},
        stats: { strength: 3, charisma: 1 },
        perk: { code: 'intimidation', name: 'Бычка', desc: '+10 к Авторитету при разборках.' }
    },
    'boxing': { 
        id: 'boxing',
        name: 'Секция Бокса', 
        desc: 'Тренер Михалыч ставит удар и выбивает дурь.', 
        cost: 200, 
        currency: 'rub',
        req: { strength: 2 },
        stats: { strength: 2, authority: 5 },
        perk: { code: 'knockout', name: 'Хук справа', desc: 'Можно работать Вышибалой.' }
    },
    'drive_school': { 
        id: 'drive_school',
        name: 'Автошкола ДОСААФ', 
        desc: 'Права категории B. Инструктор пьет, но учит.', 
        cost: 500, 
        currency: 'rub',
        req: {},
        stats: { intel: 1 },
        perk: { code: 'license', name: 'Права', desc: 'Позволяет работать водителем и таксовать.' }
    },
    'english_tape': { 
        id: 'english_tape',
        name: 'Английский на кассетах', 
        desc: '"Ландан из зе кэпитал оф Грейт Бритн".', 
        cost: 300, 
        currency: 'rub',
        req: {},
        stats: { intel: 2 },
        perk: { code: 'english', name: 'Spiking English', desc: 'Доступ к работе с иностранцами.' }
    },
    'accountant_courses': { 
        id: 'accountant_courses',
        name: 'Курсы Бухгалтеров', 
        desc: 'Счеты, арифмометр "Феликс" и двойная запись.', 
        cost: 800, 
        currency: 'rub',
        req: { intel: 2 },
        stats: { intel: 3, economy: 2 },
        perk: { code: 'accounting', name: 'Счетовод', desc: 'Видит скрытые риски в бизнесах.' }
    },
    'tech_school': { 
        id: 'tech_school',
        name: 'Радиотехникум', 
        desc: 'Паяем схемы, собираем спектрумы, воруем детали.', 
        cost: 0, 
        currency: 'rub',
        req: { intel: 3 },
        stats: { intel: 4, tech: 3 },
        perk: { code: 'repair', name: 'Золотые руки', desc: 'Можно чинить технику и работать в сервисе.' }
    },
    'carnegie': { 
        id: 'carnegie',
        name: 'Книги Карнеги', 
        desc: 'Как завоевывать друзей и оказывать влияние.', 
        cost: 150, 
        currency: 'rub',
        req: {},
        stats: { charisma: 3 },
        perk: { code: 'smile', name: 'Американская улыбка', desc: 'Торговля идет успешнее (+5% доход).' }
    },
    'management': { 
        id: 'management',
        name: 'Школа Менеджеров', 
        desc: 'Учат носить пиджак, визитки и делать важное лицо.', 
        cost: 200, 
        currency: 'dollars',
        req: { intel: 3, charisma: 2 },
        stats: { management: 3, charisma: 2, economy: 2, degree: 1 },
        perk: { code: 'manager', name: 'Эффективный менеджер', desc: 'Доступ к управленческим должностям.' }
    },
    'law_corres': { 
        id: 'law_corres',
        name: 'Юрфак (Заочно)', 
        desc: 'Диплом для галочки, но законы знать полезно.', 
        cost: 500, 
        currency: 'dollars',
        req: { intel: 4 },
        stats: { law: 3, authority: 2, degree: 1 },
        perk: { code: 'lawyer', name: 'Адвокат дьявола', desc: 'Шанс отмазаться от милиции.' }
    },
    'fake_diploma': { 
        id: 'fake_diploma',
        name: 'Диплом в переходе', 
        desc: 'МГУ, Оксфорд, Сорбонна - любая печать за ваши деньги.', 
        cost: 1000, 
        currency: 'dollars',
        req: { charisma: 3 },
        stats: { fake: true, degree: 1 },
        perk: { code: 'degree_fake', name: 'Липовый Диплом', desc: 'Формально у вас есть "Вышка".' }
    },
    'mba_fake': { 
        id: 'mba_fake',
        name: 'MBA "Рога и Копыта"', 
        desc: 'Мастер Бизнес Администрирования. Звучит гордо.', 
        cost: 3000, 
        currency: 'dollars',
        req: { management: 2, english: true },
        stats: { management: 5, prestige: 5, degree: 1 },
        perk: { code: 'mba', name: 'MBA', desc: 'Доступ к топовым позициям и международным сделкам.' }
    },
    'esoteric': { 
        id: 'esoteric',
        name: 'Курсы Экстрасенсов', 
        desc: 'Зарядка воды, чистка кармы через телевизор.', 
        cost: 500, 
        currency: 'rub',
        req: {},
        stats: { luck: 5 },
        perk: { code: 'third_eye', name: 'Третий Глаз', desc: 'Иногда видите выгодные акции заранее.' }
    },
    'security_school': { 
        id: 'security_school',
        name: 'Школа Охраны', 
        desc: 'Лицензия на ношение газового баллончика и дубинки.', 
        cost: 1500, 
        currency: 'rub',
        req: { strength: 4 },
        stats: { strength: 1, authority: 3 },
        perk: { code: 'security_lic', name: 'Лицензия ЧОП', desc: 'Можно открыть свое охранное агентство.' }
    },
    'harvard_fax': { 
        id: 'harvard_fax',
        name: 'Гарвард по факсу', 
        desc: 'Дистанционное обучение для элиты. Диплом на английском.', 
        cost: 10000, 
        currency: 'dollars',
        req: { intel: 6, english: true },
        stats: { prestige: 100, management: 10, degree: 1 },
        perk: { code: 'elite', name: 'Элита', desc: 'Вас принимают за своего в высшем обществе.' }
    }
};
