import { ui } from './ui.js';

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

        // 1. Assets Shop
        const shopDiv = document.createElement('div');
        shopDiv.className = 'assets-shop';
        shopDiv.innerHTML = '<h3>Образование и Имущество</h3>';
        
        ASSETS_DB.forEach(asset => {
            // Check ownership
            let owned = false;
            if (asset.req_item === 'computer') {
                 if (game.pcBuild && game.pcBuild.cpu && game.pcBuild.monitor) owned = true;
            } else {
                 owned = game.inventory && game.inventory[asset.req_item];
            }

            const itemEl = document.createElement('div');
            itemEl.className = 'asset-item';
            
            // Валюта
            const currencySign = asset.currency === 'dollars' ? '$' : '₽';
            const costVal = asset.cost;

            let actionHtml = '';
            if (asset.isInfo) {
                 if (owned) {
                     actionHtml = '<span class="asset-owned">Есть</span>';
                 } else {
                     actionHtml = '<button class="btn-asset info" onclick="ui.openTab(\'pc\')">Собрать</button>';
                 }
            } else {
                 if (owned) {
                     actionHtml = '<span class="asset-owned">Куплено</span>';
                 } else {
                     // Check affordability
                     let canAfford = false;
                     if(asset.currency === 'dollars') {
                         canAfford = game.dollars >= asset.cost;
                     } else {
                         canAfford = game.money >= asset.cost;
                     }

                     const btnClass = canAfford ? 'btn-asset' : 'btn-asset disabled';
                     const onClick = canAfford ? `onclick="game.buyAsset('${asset.id}')"` : '';
                     actionHtml = `<button class="${btnClass}" ${onClick}>${costVal}${currencySign}</button>`;
                 }
            }

            itemEl.innerHTML = `
                <div class="asset-info">
                    <span class="asset-name">${asset.name}</span>
                    <span class="asset-desc">${asset.desc}</span>
                </div>
                ${actionHtml}
            `;
            shopDiv.appendChild(itemEl);
        });
        
        container.appendChild(shopDiv);

        // 2. Jobs List
        const jobsDiv = document.createElement('div');
        jobsDiv.className = 'jobs-listing';
        jobsDiv.innerHTML = '<h3>Вакансии</h3>';

        JOBS_DB.forEach((job) => {
            const el = document.createElement('div');
            el.className = 'job-card';
            
            const isCurrent = game.job && game.job.id === job.id;
            
            // Sync PC status for check
            if (game.pcBuild && game.pcBuild.cpu && game.pcBuild.monitor) {
                game.inventory.computer = true;
            } else {
                game.inventory.computer = false;
            }

            const reqsMet = this.checkReqs(game, job.req);
            
            // Requirements Visualization
            let reqHtml = '<div class="job-reqs">Требования: ';
            if (Object.keys(job.req).length === 0) {
                reqHtml += 'Нет';
            } else {
                const mapNames = { 'strength': 'Сила', 'education': 'Диплом', 'car': 'Авто', 'computer': 'ПК', 'jacket': 'Пиджак' };
                reqHtml += Object.keys(job.req).map(k => {
                    const has = game.inventory[k];
                    const label = mapNames[k] || k;
                    const colorClass = has ? 'req-ok' : 'req-bad';
                    return `<span class="${colorClass}">${label}</span>`;
                }).join(', ');
            }
            reqHtml += '</div>';

            // Button Logic
            let btnHtml = '';
            if (isCurrent) {
                btnHtml = '<button class="btn-job current" disabled>Вы работаете здесь</button>';
            } else {
                const disabled = !reqsMet ? 'disabled' : '';
                btnHtml = `<button class="btn-job ${disabled}" onclick="game.applyForJob('${job.id}')" ${disabled}>${reqsMet ? 'Устроиться' : 'Закрыто'}</button>`;
            }

            const currentSalary = game.getSalary(job.base_salary);

            el.innerHTML = `
                <div class="job-header">
                    <span class="job-title">${job.name}</span>
                    <span class="job-salary">~${currentSalary}₽/мес</span>
                </div>
                <div class="job-desc">${job.desc}</div>
                ${reqHtml}
                <div class="job-perk">Бонус: <b>${job.perk.name}</b></div>
                <div class="job-actions">${btnHtml}</div>
            `;
            
            jobsDiv.appendChild(el);
        });

        container.appendChild(jobsDiv);
    }

    static checkReqs(game, reqs) {
        if (!reqs) return true;
        for (let r in reqs) {
            if (!game.inventory || !game.inventory[r]) return false;
        }
        return true;
    }

    static buyAsset(game, id) {
        const asset = ASSETS_DB.find(a => a.id === id);
        if (!asset) return;
        
        if (game.inventory[asset.req_item]) {
            ui.log("У вас это уже есть!");
            return;
        }

        if (asset.currency === 'dollars') {
             if (game.dollars >= asset.cost) {
                 game.dollars -= asset.cost;
                 game.inventory[asset.req_item] = true;
                 ui.log(`Куплено за ${asset.cost}$: ${asset.name}`);
                 game.renderAll();
             } else {
                 ui.log("Недостаточно долларов (У.Е.)!");
             }
        } else {
             if (game.money >= asset.cost) {
                 game.money -= asset.cost;
                 game.inventory[asset.req_item] = true;
                 ui.log(`Куплено: ${asset.name}`);
                 game.renderAll();
             } else {
                 ui.log("Недостаточно денег!");
             }
        }
    }

    static apply(game, jobId) {
        const job = this.getJob(jobId);
        if (!job) return;

        // Sync PC inventory status just in case
        if (game.pcBuild && game.pcBuild.cpu && game.pcBuild.monitor) {
             game.inventory.computer = true;
        }

        if (!this.checkReqs(game, job.req)) {
            ui.log('Не выполнены требования.'); 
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
