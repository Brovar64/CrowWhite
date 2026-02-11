import { ui } from './ui.js';
import { PC_PARTS, PC_TASKS, BBS_LIST } from './pc_data.js';

export const PcBuild = {
    // Current user configuration
    currentBuild: {
        cpu: null,
        gpu: null,
        hdd: null,
        monitor: null,
        sound: null,
        disk_drive: null,
        modem: null,
        software: [] // Installed software IDs
    },

    // BBS State
    currentBbs: null,

    init(gameInstance) {
        // Load existing state if game has saved one (future proofing)
        if (gameInstance.pcBuild) {
            this.currentBuild = gameInstance.pcBuild;
            if (!this.currentBuild.software) this.currentBuild.software = [];
        } else {
            // Default empty build
            this.currentBuild = {
                cpu: null,
                gpu: null,
                hdd: null,
                monitor: null,
                sound: null,
                disk_drive: null,
                modem: null,
                software: []
            };
        }
    },

    render(gameInstance) {
        const container = document.getElementById('tab-pc');
        if (!container) return;

        let html = '<div class="pc-build-container">';
        
        // --- Split View: Left (Specs & OS), Right (Shop & Jobs) ---
        html += '<div class="pc-columns">';

        // LEFT COLUMN: Specs
        html += '<div class="pc-left-col">';
        html += '<div class="pc-specs-panel">';
        html += '<h3>Мой Компьютер (1990)</h3>';
        
        const cpuName = this.currentBuild.cpu ? this.currentBuild.cpu.name : '<span class="missing">Нет процессора</span>';
        const gpuName = this.currentBuild.gpu ? this.currentBuild.gpu.name : '<span class="missing">Нет видеокарты</span>';
        const hddName = this.currentBuild.hdd ? `${this.currentBuild.hdd.name} (${this.getFreeSpace()}MB free)` : '<span class="missing">Нет диска</span>';
        const monName = this.currentBuild.monitor ? this.currentBuild.monitor.name : '<span class="missing">Нет монитора</span>';
        const sndName = this.currentBuild.sound ? this.currentBuild.sound.name : '<span class="missing">Нет звука</span>';
        const drvName = this.currentBuild.disk_drive ? this.currentBuild.disk_drive.name : '<span class="missing">Нет привода</span>';
        const modName = this.currentBuild.modem ? this.currentBuild.modem.name : '<span class="missing">Нет модема</span>';

        html += `<div class="spec-row"><span>CPU:</span> <b>${cpuName}</b></div>`;
        html += `<div class="spec-row"><span>GPU:</span> <b>${gpuName}</b></div>`;
        html += `<div class="spec-row"><span>HDD:</span> <b>${hddName}</b></div>`;
        html += `<div class="spec-row"><span>MON:</span> <b>${monName}</b></div>`;
        html += `<div class="spec-row"><span>SND:</span> <b>${sndName}</b></div>`;
        html += `<div class="spec-row"><span>DRV:</span> <b>${drvName}</b></div>`;
        html += `<div class="spec-row"><span>MOD:</span> <b>${modName}</b></div>`;

        // Calculate Total Power/Rating
        const power = this.calculatePower();
        html += `<div class="pc-rating">Рейтинг: <span class="rating-val">${power}</span></div>`;
        html += '</div>'; // end pc-specs-panel

        // Installed Soft List
        html += '<div class="pc-soft-panel">';
        html += '<h4>Установленное ПО</h4>';
        if (this.currentBuild.software.length === 0) {
            html += '<div class="soft-empty">Пусто</div>';
        } else {
            this.currentBuild.software.forEach(softId => {
               const soft = PC_PARTS.software.find(s => s.id === softId);
               if(soft) html += `<div class="soft-installed">- ${soft.name}</div>`;
            });
        }
        html += '</div>'; // end soft-panel
        html += '</div>'; // end left-col

        // RIGHT COLUMN: Tabs for Shop / Work
        html += '<div class="pc-right-col">';

        // Sub-tabs
        html += `
        <div class="pc-subtabs">
            <button class="pc-tab-btn active" id="btn-pc-shop" onclick="game.togglePcTab('shop')">Магазин</button>
            <button class="pc-tab-btn" id="btn-pc-work" onclick="game.togglePcTab('work')">Фриланс</button>
            <button class="pc-tab-btn" id="btn-pc-bbs" onclick="game.togglePcTab('bbs')">BBS (Сеть)</button>
        </div>
        `;

        // --- SHOP VIEW ---
        html += '<div id="pc-view-shop" class="pc-view active">';
        html += '<div class="pc-shop-list">';

        // Hardware Categories
        const categories = [
            { key: 'cpu', label: 'Процессоры' },
            { key: 'gpu', label: 'Видеокарты' },
            { key: 'hdd', label: 'Жесткие диски' },
            { key: 'monitor', label: 'Мониторы' },
            { key: 'sound', label: 'Звуковые карты' },
            { key: 'disk_drive', label: 'Дисководы' },
            { key: 'modem', label: 'Модемы' }
        ];

        categories.forEach(cat => {
            html += `<div class="part-category"><h5>${cat.label}</h5><div class="parts-list">`;
            const parts = PC_PARTS[cat.key];
            if (parts) {
                parts.forEach(part => {
                    if (!part.available) return;
                    
                    const isOwned = this.currentBuild[cat.key] && this.currentBuild[cat.key].id === part.id;
                                const btnClass = isOwned ? 'btn-owned' : (gameInstance.money >= gameInstance.getRubCost(part.base_cost) ? 'btn-buy' : 'btn-disabled');
            const btnText = isOwned ? 'Установлено' : `${gameInstance.getRubCost(part.base_cost)}₽`;
            const onClick = isOwned ? '' : `onclick="game.buyPcPart('${cat.key}', '${part.id}')"`;

                    html += `
                        <div class="part-item">
                            <div class="part-info">
                                <span class="part-name">${part.name}</span>
                                <span class="part-stat">PWR: ${part.performance || part.capacity || part.quality || 0}</span>
                            </div>
                            <button class="shop-btn ${btnClass}" ${onClick}>${btnText}</button>
                        </div>
                    `;
                });
            }
            html += `</div></div>`;
        });

        // Software Shop
        html += `<div class="part-category"><h5>Софт (Дискета 5.25")</h5><div class="parts-list">`;
        PC_PARTS.software.forEach(soft => {
            const isInstalled = this.currentBuild.software.includes(soft.id);
            const canAfford = gameInstance.money >= gameInstance.getRubCost(soft.base_cost);
            const hasSpace = this.getFreeSpace() >= soft.space;
            // Requirements check
            let reqMet = true;
            if (soft.req_os && !this.currentBuild.software.includes(soft.req_os)) reqMet = false; // Need OS
            if (soft.type === 'os' && !this.currentBuild.cpu) reqMet = false; // OS needs CPU at least

            let btnClass = isInstalled ? 'btn-owned' : (canAfford && hasSpace && reqMet ? 'btn-buy' : 'btn-disabled');
            let btnText = isInstalled ? 'Установлено' : `${gameInstance.getRubCost(soft.base_cost)}₽`;

            if (!hasSpace && !isInstalled) btnText = 'Нет места';
            if (!reqMet && !isInstalled) btnText = 'Требования!';

            const onClick = (isInstalled || btnClass === 'btn-disabled') ? '' : `onclick="game.buySoftware('${soft.id}')"`;

            html += `
                <div class="part-item">
                    <div class="part-info">
                        <span class="part-name">${soft.name}</span>
                        <span class="part-stat">${soft.space}MB</span>
                    </div>
                    <button class="shop-btn ${btnClass}" ${onClick}>${btnText}</button>
                </div>
            `;
        });
        html += `</div></div>`; // End soft shop

        html += '</div></div>'; // end pc-shop-list & pc-view-shop

        // --- WORK VIEW ---
        html += '<div id="pc-view-work" class="pc-view" style="display:none">';

        if (!this.currentBuild.cpu || !this.currentBuild.monitor) {
             html += '<div class="pc-msg">ПК не работает. Нужен процессор и монитор.</div>';
        } else if (!this.currentBuild.software.some(id => id === 'os_dos')) {
             html += '<div class="pc-msg">Система не найдена. Купите и установите MS-DOS.</div>';
        } else {
             html += '<div class="tasks-list">';
             PC_TASKS.forEach(task => {
                 // Check requirements
                 let canDo = true;
                 let reason = '';

                 if (task.req_app && !this.currentBuild.software.includes(task.req_app)) { canDo = false; reason = 'Нужен софт'; }
                 if (task.req_cpu && (!this.currentBuild.cpu || this.currentBuild.cpu.performance < task.req_cpu)) { canDo = false; reason = 'Слабый CPU'; }
                 if (task.req_gpu && (!this.currentBuild.gpu || this.currentBuild.gpu.performance < task.req_gpu)) { canDo = false; reason = 'Слабая GPU'; }
                 if (task.req_modem && !this.currentBuild.modem) { canDo = false; reason = 'Нет модема'; }
                 if (gameInstance.energy < task.energy) { canDo = false; reason = 'Мало энергии'; }

                 const btnClass = canDo ? 'btn-work' : 'btn-disabled';
                 const onClick = canDo ? `onclick="game.doPcTask('${task.id}')"` : '';

                 const reward = gameInstance.getSalary(task.base_reward);
                 html += `
                    <div class="task-card">
                        <div class="task-header">
                            <span class="task-name">${task.name}</span>
                            <span class="task-reward">+${reward}₽</span>
                        </div>
                        <div class="task-desc">${task.desc}</div>
                        <div class="task-cost">⚡ -${task.energy}</div>
                        <button class="task-btn ${btnClass}" ${onClick}>${canDo ? 'Выполнить' : reason}</button>
                    </div>
                 `;
             });
             html += '</div>';
        }

        html += '</div>'; // end pc-view-work

        // --- BBS VIEW ---
        html += '<div id="pc-view-bbs" class="pc-view" style="display:none">';
        this.renderBBS(gameInstance, html); // Helper
        html += '</div>';

        html += '</div>'; // end right-col
        html += '</div>'; // end pc-columns
        html += '</div>'; // end pc-build-container

        container.innerHTML = html;
    },

    // Override main render to inject BBS properly
    // Actually let's just use DOM manipulation after innerHTML set in main render
    // Or just construct string here.

    renderBBS(game, containerHtml) {
        // We will append to the container in the main render function?
        // Let's just return string
        // But wait, render() uses container.innerHTML = html.
        // So I need to add BBS HTML to the main html string.
        // Let's fix structure.
    },

    // --- Logic for Tabs ---

    toggleTab(tabName) {
        const tabs = ['shop', 'work', 'bbs'];
        tabs.forEach(t => {
            const el = document.getElementById('pc-view-' + t);
            const btn = document.getElementById('btn-pc-' + t);
            if (t === tabName) {
                if(el) el.style.display = 'block';
                if(el) el.classList.add('active');
                if(btn) btn.classList.add('active');
            } else {
                if(el) el.style.display = 'none';
                if(el) el.classList.remove('active');
                if(btn) btn.classList.remove('active');
            }
        });

        // Special init for BBS if opened
        if (tabName === 'bbs') {
            this.updateBbsView();
        }
    },

    updateBbsView() {
        const container = document.getElementById('pc-view-bbs');
        if (!container) return;

        // 1. Check Modem & Soft
        const hasModem = this.currentBuild.modem && this.currentBuild.modem.id !== 'modem_none';
        const hasTerm = this.currentBuild.software.includes('app_modem');

        if (!hasModem) {
            container.innerHTML = '<div class="bbs-screen error">ОШИБКА: Модем не обнаружен.<br>Купите модем в магазине.</div>';
            return;
        }
        if (!hasTerm) {
            container.innerHTML = '<div class="bbs-screen error">ОШИБКА: Терминал не установлен.<br>Установите "Term (BBS)".</div>';
            return;
        }

        // 2. Main BBS Screen
        if (!this.currentBbs) {
            // Server List
            let html = '<div class="bbs-screen term">';
            html += '<div class="term-header">ATDT... CONNECT 1200 BAUD... OK</div>';
            html += '<div class="term-list">';
            const callCost = gameInstance.getRubCost(5);
            html += `<div>Доступные сети (Цена входа: ${callCost}₽):</div>`;

            BBS_LIST.forEach(bbs => {
               // Check requirements (e.g. modem speed level)
               const modemSpeed = this.currentBuild.modem.speed; // 1 or 2
               const canConnect = modemSpeed >= bbs.req_level;

               const btnClass = canConnect ? 'term-btn' : 'term-btn disabled';
               const click = canConnect ? `onclick="game.connectBbs('${bbs.id}')"` : '';
               const status = canConnect ? '[CONNECT]' : '[LOW SIGNAL]';

               html += `
                <div class="bbs-item">
                    <span class="bbs-name">${bbs.name} (${bbs.phone})</span>
                    <span class="bbs-desc">${bbs.desc}</span>
                    <button class="${btnClass}" ${click}>${status}</button>
                </div>
               `;
            });

            html += '</div></div>';
            container.innerHTML = html;
        } else {
            // Inside a BBS
            const bbs = this.currentBbs;
            let html = `<div class="bbs-screen term">`;
            html += `<div class="term-header">Подключено к: ${bbs.name} <button class="term-exit" onclick="game.disconnectBbs()">[EXIT]</button></div>`;
            html += `<div class="term-content">`;

            bbs.content.forEach((item, idx) => {
                html += `<div class="term-entry">`;

                if (item.type === 'news' || item.type === 'rumor') {
                    html += `<div class="entry-title">[NEWS] ${item.title}</div>`;
                    html += `<div class="entry-text">${item.text}</div>`;
                    // Auto-apply effect if not applied yet? (Usually on click)
                    // Let's make button "Read" to spend energy
                    html += `<button class="term-action" onclick="game.bbsAction('${idx}')">Читать (-${item.energy}⚡)</button>`;
                } else if (item.type === 'file') {
                    html += `<div class="entry-title">[FILE] ${item.name} (${item.size}MB)</div>`;
                    html += `<div class="entry-text">Risk: ${item.risk * 100}% Virus</div>`;

                    // Check if already installed
                    const isInstalled = this.currentBuild.software.includes(item.id);
                    if (isInstalled) {
                        html += `<div class="entry-status">Установлено</div>`;
                    } else {
                        html += `<button class="term-action" onclick="game.bbsAction('${idx}')">Скачать (-${item.energy}⚡)</button>`;
                    }
                }

                html += `</div>`;
            });

            html += `</div></div>`;
            container.innerHTML = html;
        }
    },

    connectBbs(gameInstance, bbsId) {
        const cost = gameInstance.getRubCost(5);
        if (gameInstance.money >= cost) {
            gameInstance.money -= cost;
            this.currentBbs = BBS_LIST.find(b => b.id === bbsId);
            ui.log(`Подключение к ${this.currentBbs.name}... (-${cost}₽)`);
            gameInstance.renderAll(); // Will trigger render -> updateBbsView
        } else {
            ui.log(`Нет денег на телефонный звонок (${cost}₽).`);
        }
    },

    disconnectBbs() {
        this.currentBbs = null;
        this.updateBbsView(); // Just update view, no need for full render
    },

    bbsAction(gameInstance, index) {
        if (!this.currentBbs) return;
        const item = this.currentBbs.content[index];

        if (gameInstance.energy >= item.energy) {
            gameInstance.energy -= item.energy;

            if (item.type === 'rumor') {
                // Apply market effect
                // Assume simple logic for now
                // We need to access stocks. Let's pass gameInstance completely.
                const stock = gameInstance.stocks.find(s => s.id === item.effect.target);
                if (stock) {
                    stock.price = Math.floor(stock.price * item.effect.val);
                    ui.log(`Инсайд сработал! ${stock.name} теперь стоит ${stock.price}₽`);
                }
            } else if (item.type === 'news') {
                 ui.log(`Прочитано: ${item.text}`);
            } else if (item.type === 'file') {
                 // Check space
                 if (this.getFreeSpace() >= item.size) {
                     // Virus check
                     const roll = Math.random();
                     const hasAntivirus = this.currentBuild.software.includes('app_antivirus');
                     const risk = hasAntivirus ? item.risk / 2 : item.risk;

                     if (roll < risk) {
                         ui.log("ВИРУС! Система повреждена!");
                         // Format C: (Remove DOS)
                         this.currentBuild.software = [];
                         this.disconnectBbs();
                     } else {
                         this.currentBuild.software.push(item.id);
                         ui.log(`Скачано: ${item.name}`);
                     }
                 } else {
                     ui.log("Нет места на диске!");
                     return; // Don't spend energy if fail? well, we spent it on downloading attempt
                 }
            }

            gameInstance.renderAll();
        } else {
            ui.log("Не хватает энергии!");
        }
    },

    // ... existing buySoftware, doTask ...

    getFreeSpace() {
        if (!this.currentBuild.hdd) return 0;
        let used = 0;
        this.currentBuild.software.forEach(id => {
            const s = PC_PARTS.software.find(x => x.id === id);
            if (s) used += s.space;
        });
        return this.currentBuild.hdd.capacity - used;
    },

    buySoftware(gameInstance, softId) {
        const soft = PC_PARTS.software.find(s => s.id === softId);
        if (!soft) return;

        const cost = gameInstance.getRubCost(soft.base_cost);
        if (gameInstance.money >= cost) {
             gameInstance.money -= cost;
             this.currentBuild.software.push(softId);
             gameInstance.pcBuild = this.currentBuild;
             ui.log(`Установлено: ${soft.name}`);
             gameInstance.renderAll();
        }
    },

    doTask(gameInstance, taskId) {
        const task = PC_TASKS.find(t => t.id === taskId);
        if (!task) return;

        if (gameInstance.energy >= task.energy) {
            const reward = gameInstance.getSalary(task.base_reward);
            gameInstance.energy -= task.energy;
            gameInstance.money += reward;
            ui.log(`Выполнено: ${task.name} (+${reward}₽)`);
            gameInstance.renderAll();
        } else {
            ui.log("Не хватает энергии!");
        }
    },

    buyPart(gameInstance, type, partId) {
        // Find part data
        const partsList = PC_PARTS[type];
        const part = partsList.find(p => p.id === partId);

        if (!part) {
            ui.log("Ошибка: Деталь не найдена.");
            return;
        }

        if (this.currentBuild[type] && this.currentBuild[type].id === partId) {
            ui.log("У вас уже установлена эта деталь.");
            return;
        }

        const cost = gameInstance.getRubCost(part.base_cost);

        if (gameInstance.money >= cost) {
            gameInstance.money -= cost;

            // Sell old part (half price) if exists
            if (this.currentBuild[type] && this.currentBuild[type].base_cost > 0) {
                // Refund is also inflated
                const refund = Math.floor(gameInstance.getRubCost(this.currentBuild[type].base_cost) / 2);
                gameInstance.money += refund;
                ui.log(`Продано старое (${this.currentBuild[type].name}): +${refund}₽`);
            }

            this.currentBuild[type] = part;
            gameInstance.pcBuild = this.currentBuild; // Sync with game state
            
            ui.log(`Куплено и установлено: ${part.name}`);
            gameInstance.renderAll();
        } else {
            ui.log("Недостаточно денег!");
        }
    },

    calculatePower() {
        let score = 0;
        if (this.currentBuild.cpu) score += (this.currentBuild.cpu.performance * 10);
        if (this.currentBuild.gpu) score += (this.currentBuild.gpu.performance * 10);
        if (this.currentBuild.hdd) score += Math.floor(this.currentBuild.hdd.capacity / 2); // 10MB = 5 pts
        if (this.currentBuild.monitor) score += (this.currentBuild.monitor.quality * 5);
        if (this.currentBuild.sound) score += (this.currentBuild.sound.quality * 3);
        if (this.currentBuild.disk_drive) score += (this.currentBuild.disk_drive.speed * 3);
        if (this.currentBuild.modem) score += (this.currentBuild.modem.speed * 5);
        return score;
    }
};
