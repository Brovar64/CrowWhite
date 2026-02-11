export const PC_PARTS = {
    cpu: [
        { id: 'cpu_8088', name: 'Intel 8088 (4.77 MHz)', performance: 1, cost: 500, available: true },
        { id: 'cpu_286', name: 'Intel 286 (12 MHz)', performance: 3, cost: 1500, available: true },
        { id: 'cpu_386', name: 'Intel 386DX (33 MHz)', performance: 8, cost: 4000, available: false }
    ],
    hdd: [
        { id: 'hdd_10mb', name: 'HDD 10 MB', capacity: 10, cost: 800, available: true },
        { id: 'hdd_20mb', name: 'HDD 20 MB', capacity: 20, cost: 1400, available: true },
        { id: 'hdd_40mb', name: 'HDD 40 MB', capacity: 40, cost: 2500, available: false }
    ],
    monitor: [
        { id: 'mon_cga', name: 'CGA (4 colors)', quality: 1, cost: 1000, available: true },
        { id: 'mon_ega', name: 'EGA (16 colors)', quality: 2, cost: 2000, available: true },
        { id: 'mon_vga', name: 'VGA (256 colors)', quality: 4, cost: 4500, available: false }
    ],
    gpu: [
        // At start - no dedicated GPU available
        { id: 'gpu_none', name: 'Встроенная графика', performance: 0, cost: 0, available: true },
        { id: 'gpu_ega', name: 'EGA Card', performance: 2, cost: 1200, available: false },
        { id: 'gpu_vga', name: 'VGA Card', performance: 5, cost: 3000, available: false }
    ],
    sound: [
        { id: 'snd_none', name: 'PC Speaker', quality: 0, cost: 0, available: true },
        { id: 'snd_adlib', name: 'AdLib Music Card', quality: 2, cost: 800, available: true },
        { id: 'snd_sb', name: 'Sound Blaster', quality: 5, cost: 1500, available: false }
    ],
    disk_drive: [
        { id: 'drive_none', name: 'Нет привода', speed: 0, cost: 0, available: true },
        { id: 'drive_525', name: 'FDD 5.25" (360KB)', speed: 1, cost: 500, available: true },
        { id: 'drive_35', name: 'FDD 3.5" (1.44MB)', speed: 3, cost: 900, available: true }
    ],
    modem: [
        { id: 'modem_none', name: 'Нет модема', speed: 0, cost: 0, available: true },
        { id: 'modem_1200', name: 'Modem 1200 baud', speed: 1, cost: 700, available: true },
        { id: 'modem_2400', name: 'Modem 2400 baud', speed: 2, cost: 1200, available: false }
    ],
    software: [
        { id: 'os_dos', name: 'MS-DOS 3.3', type: 'os', space: 2, cost: 200, req_cpu: 1 },
        { id: 'app_edit', name: 'Text Editor', type: 'app', space: 1, cost: 100, req_os: 'os_dos' },
        { id: 'app_basic', name: 'BASIC', type: 'app', space: 2, cost: 300, req_os: 'os_dos' },
        { id: 'app_paint', name: 'Paintbrush', type: 'app', space: 3, cost: 400, req_os: 'os_dos', req_gpu: 2 }, // EGA required
        { id: 'game_tetris', name: 'Tetris', type: 'game', space: 1, cost: 150, req_os: 'os_dos' },
        { id: 'app_modem', name: 'Term (BBS)', type: 'app', space: 1, cost: 250, req_os: 'os_dos', req_modem: 1 },
        { id: 'app_antivirus', name: 'Aidstest 1.0', type: 'app', space: 1, cost: 500, req_os: 'os_dos' }
    ]
};

export const PC_TASKS = [
    { id: 'task_typing', name: 'Набор текста', reward: 150, energy: 1, time: 0, req_app: 'app_edit', desc: 'Скучно, но платят.' },
    { id: 'task_calc', name: 'Расчеты в BASIC', reward: 300, energy: 2, time: 0, req_app: 'app_basic', req_cpu: 2, desc: 'Нужен 286 проц.' },
    { id: 'task_design', name: 'Рисование логотипа', reward: 500, energy: 2, time: 0, req_app: 'app_paint', req_gpu: 2, desc: 'Нужна EGA карта.' },
    { id: 'task_hack_simple', name: 'Взлом пароля (BBS)', reward: 400, energy: 2, time: 0, req_app: 'app_modem', req_modem: 1, desc: 'Нужен модем.' }
];

export const BBS_LIST = [
    {
        id: 'bbs_city',
        name: 'City News BBS',
        phone: '555-0101',
        desc: 'Новости, погода, слухи.',
        req_level: 0,
        content: [
            { type: 'news', title: 'Прогноз погоды', text: 'Завтра солнечно. Хороший день для прогулок.', energy: 1 },
            { type: 'rumor', title: 'Слухи Биржи', text: 'Говорят, Нефть пойдет вверх!', energy: 1, effect: { type: 'market', target: 'oil', val: 1.2 } }
        ]
    },
    {
        id: 'bbs_warez',
        name: 'Dark Alley (Warez)',
        phone: '555-6666',
        desc: 'Пиратский софт. Осторожно, вирусы!',
        req_level: 1, // Need modem 1200+
        content: [
            { type: 'file', id: 'app_paint', name: 'Paintbrush (Cracked)', size: 3, risk: 0.3, energy: 2 },
            { type: 'file', id: 'game_tetris', name: 'Tetris (Cracked)', size: 1, risk: 0.2, energy: 1 }
        ]
    },
    {
        id: 'bbs_chat',
        name: 'Hacker Chat',
        phone: '555-1337',
        desc: 'Элитный чат. Нужен быстрый модем.',
        req_level: 2, // Need modem 2400+
        content: [
            { type: 'job', title: 'Заказ: Взлом базы', reward: 1000, energy: 2, req_cpu: 3 }
        ]
    }
];
