export const JOBS_DB = [
    {
        id: 'janitor',
        name: 'Дворник',
        salary: 150,
        prestige: 1,
        desc: 'Метла, снег и свежий воздух. Никаких требований.',
        req: {},
        perk: { name: 'Находки', desc: 'Шанс найти мелочь (10$) каждый день.' }
    },
    {
        id: 'loader',
        name: 'Грузчик',
        salary: 300,
        prestige: 5,
        desc: 'Тяжело, но платят сразу. Спина будет болеть.',
        req: { strength: true }, 
        perk: { name: 'Физкультура', desc: '+1 к Макс. Энергии.' }
    },
    {
        id: 'driver',
        name: 'Бомбила',
        salary: 600,
        prestige: 20,
        desc: 'Развоз пьяных клиентов по ночам.',
        req: { car: true },
        perk: { name: 'Мобильность', desc: 'Такси бесплатно (карта Такси не тратит денег).' }
    },
    {
        id: 'manager',
        name: 'Менеджер',
        salary: 1200,
        prestige: 50,
        desc: 'Офис, кондиционер, пасьянс "Косынка".',
        req: { education: true, computer: true },
        perk: { name: 'Связи', desc: 'Банковский процент по вкладу выше (+5%).' }
    },
    {
        id: 'director',
        name: 'Директор "Рога и Копыта"',
        salary: 5000,
        prestige: 100,
        desc: 'Малиновый пиджак и уважение.',
        req: { education: true, car: true, jacket: true },
        perk: { name: 'Неприкосновенность', desc: 'Иммунитет к наездам бандитов.' }
    }
];

export class Jobs {
    constructor() {
        this.currentJob = null;
    }

    static getJobs() {
        return JOBS_DB;
    }

    static getJob(id) {
        return JOBS_DB.find(j => j.id === id);
    }

    static render(game) {
        const container = document.getElementById('jobs-list');
        if (!container) return;
        container.innerHTML = '';

        JOBS_DB.forEach((job, index) => {
            const el = document.createElement('div');
            el.className = 'job-card';
            
            // Logic for availability: Only first is available initially?
            // User said: "available will be only the first one".
            // Let's assume we unlock them sequentially or just lock them hard for now except the first one.
            // But we also need to check requirements.
            
            // For this task, let's say only index 0 is "Unlocked" to apply, 
            // OR the user meant "First job in the list is the only one you can get right now".
            // I'll assume standard progression: You can see all, but only apply to the first one unless logic changes.
            // However, the prompt implies "list... available only first". 
            // I will make the first one interactable, others disabled visually with a lock icon.
            
            const isUnlocked = index === 0; // Only first one available as per request
            const isCurrent = game.job && game.job.id === job.id;
            
            // Check reqs
            const reqsMet = this.checkReqs(game, job.req);
            
            let reqHtml = '';
            if (Object.keys(job.req).length > 0) {
                reqHtml = '<div class="job-reqs">Требования: ' + 
                    Object.entries(job.req).map(([k,v]) => {
                        const has = game.inventory && game.inventory[k];
                        return `<span class="${has ? 'ok' : 'red'}">${k}</span>`;
                    }).join(', ') + '</div>';
            } else {
                reqHtml = '<div class="job-reqs">Требования: Нет</div>';
            }

            el.innerHTML = `
                <div class="job-header">
                    <span class="job-title">${job.name}</span>
                    <span class="job-salary">${job.salary}$/мес</span>
                </div>
                <div class="job-desc">${job.desc}</div>
                ${reqHtml}
                <div class="job-perk">Бонус: <b>${job.perk.name}</b> (${job.perk.desc})</div>
                <div class="job-actions">
                    ${isCurrent 
                        ? '<button class="btn-job current" disabled>Вы работаете здесь</button>'
                        : `<button class="btn-job ${!isUnlocked || !reqsMet ? 'disabled' : ''}" 
                             onclick="game.applyForJob('${job.id}')" 
                             ${!isUnlocked || !reqsMet ? 'disabled' : ''}>
                             ${!isUnlocked ? 'Недоступно' : (reqsMet ? 'Устроиться' : 'Нет требований')}
                           </button>`
                    }
                </div>
            `;
            
            if (!isUnlocked && !isCurrent) {
                el.classList.add('locked');
            }
            
            container.appendChild(el);
        });
    }

    static checkReqs(game, reqs) {
        if (!reqs) return true;
        for (let r in reqs) {
            if (!game.inventory || !game.inventory[r]) return false;
        }
        return true;
    }

    static apply(game, jobId) {
        const job = this.getJob(jobId);
        if (!job) return;

        // Verify again
        if (!this.checkReqs(game, job.req)) {
            // ui.log('Не хватает требований!'); 
            // UI logic handled in game.js usually? Or we can call ui.log if imported.
            return false;
        }

        game.job = job;
        return true;
    }

    static paySalary(game) {
        if (game.job) {
            game.money += game.job.salary;
            return game.job.salary;
        }
        return 0;
    }
}
