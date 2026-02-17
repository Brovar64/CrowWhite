import { defineStore } from 'pinia';
import { CONFIG } from '../data/config';
import { CARDS_DB } from '../data/cards';
import { ASSETS_DB, JOBS_DB } from '../data/jobs';
import { useBusinessStore } from '../stores/business';
import { EDUCATION_DB } from '../data/education';
import { PROPERTY_DB } from '../data/property';
import { PC_PARTS, PC_TASKS, BBS_LIST } from '../data/pc_data';
import { Events } from '../data/events';
import { i18n } from '../i18n';

export const XP_PER_LEVEL = 100;

export const useGameStore = defineStore('game', {
  state: () => ({
    // Economy
    money: CONFIG.START.MONEY,
    dollars: CONFIG.START.DOLLARS,
    exchangeRate: CONFIG.START.EXCHANGE_RATE,
    debt: CONFIG.START.DEBT,
    
    // Player Stats
    energy: CONFIG.START.ENERGY,
    maxEnergy: CONFIG.START.MAX_ENERGY,
    mood: CONFIG.START.MOOD,
    
    // Time
    day: 1,
    currentMonth: 1,
    dayEvents: {},
    
    // Inventory & Status
    job: null,
    inventory: {
      education: false,
      car: false,
      computer: false,
      strength: false,
      jacket: false
    },
    businesses: [],
    education: {
        school: true // Basic school education
    },
    property: {},
    stats: {
        strength: 0,
        intel: 0,
        charisma: 0,
        economy: 0, // renamed from commerce implicitly if it was intended to be commerce.
                    // User asked for "Commerce" (Коммерция), but existing stat is "economy".
                    // I will stick with 'economy' key but label it "Коммерция" in UI.
        tech: 0,
        authority: 0,
        management: 0,
        law: 0
    },
    statsExp: {
        strength: 0,
        intel: 0,
        charisma: 0,
        economy: 0,
        tech: 0,
        authority: 0,
        management: 0,
        law: 0
    },

    // PC
    pcBuild: {
      cpu: null,
      gpu: null,
      hdd: null,
      monitor: null,
      sound: null,
      disk_drive: null,
      modem: null,
      software: []
    },
    currentBbs: null,

    // Cards
    hand: [],
    activeBuffs: [], // Array of objects: { id, duration, effect, value, name }

    // Stocks
    stocks: [
      { id: 'oil', name: 'Нефть', price: 10000, owned: 0 },
      { id: 'gold', name: 'Золото', price: 5000, owned: 0 },
      { id: 'mmm', name: 'МММ', price: 1000, owned: 0 }
    ],

    // Bank
    bankDeposit: 0,
    bankDebt: 0,
    bankLimit: 50000,

      //Logs
    logs: [],
    isEventLocked: false,
    notifications: []
  }),

  actions: {
    addLog(msg, type='neutral', rarity=1, changes={}) {
      const dateStr = `[День ${this.day}]`;
      const fullMsg = `${dateStr} ${msg}`;
      this.logs.push(fullMsg);

      // Add Notification
      // Only for significant events or explicit calls
      // Assuming addLog is called for everything, we might filter or just show all.
      // For now, let's treat addLog as the source of notifications if it's an event.
      // We will need to adapt calls to addLog to include more info or handle it here.

      // If changes are present or it is a distinct event type, show notification
      if (type !== 'neutral' || Object.keys(changes).length > 0) {
        this.addNotification({
           message: msg,
           type,
           rarity,
           ...changes
        });
      }
    },

    addNotification(n) {
        const id = Date.now() + Math.random();
        this.notifications.push({ id, ...n });
        setTimeout(() => {
            this.removeNotification(id);
        }, 5000);
    },

    removeNotification(id) {
        this.notifications = this.notifications.filter(n => n.id !== id);
    },

    addStatExp(stat, amount) {
        if (this.stats[stat] === undefined) return;

        this.statsExp[stat] += amount;
        let leveledUp = false;

        while (this.statsExp[stat] >= XP_PER_LEVEL) {
            this.statsExp[stat] -= XP_PER_LEVEL;
            this.stats[stat]++;
            leveledUp = true;
        }

        if (leveledUp) {
            // Optional: Localize stat name if possible or use a map
            const statNames = {
                strength: 'Сила',
                intel: 'Интеллект',
                charisma: 'Харизма',
                economy: 'Коммерция',
                tech: 'Техника',
                authority: 'Авторитет',
                management: 'Менеджмент',
                law: 'Право'
            };
            const name = statNames[stat] || stat;
            this.addLog(`📈 ${name}: уровень повышен! (${this.stats[stat]})`);
        }
    },

    initGame() {
      this.drawHand(3);
      this.generateMonthEvents();
      this.addLog('Система загружена...');
    },

    generateMonthEvents() {
      const map = {};
      for(let i=1; i<=30; i++) {
          const r = Math.random();
          if(r > 0.8) map[i] = 'bad';
          else if(r < 0.1) map[i] = 'good';
          else if(r > 0.4 && r < 0.6) map[i] = 'neutral';
      }
      this.dayEvents = map;
    },

    drawHand(count) {
      const limit = 3;
      const freeSlots = limit - this.hand.length;
      
      if (freeSlots <= 0) {
        this.addLog("Рука полна! Карты сгорели.");
        return;
      }

      const toDraw = Math.min(count, freeSlots);
      const deckKeys = Object.keys(CARDS_DB);

      for(let i=0; i<toDraw; i++) {
        const idx = Math.floor(Math.random() * deckKeys.length);
        this.hand.push(deckKeys[idx]);
      }
    },

    makeTurn() {
      const roll = Math.floor(Math.random() * 6) + 1;
      this.movePlayer(roll);
    },

    movePlayer(steps) {
      // Mood Decay
      this.mood -= 5;
      this.marketFluctuation();

      // Process Buffs (decrease duration)
      if (this.activeBuffs.length > 0) {
          this.activeBuffs.forEach(b => b.duration--);
          this.activeBuffs = this.activeBuffs.filter(b => b.duration > 0);
      }

      if (this.mood < 0) this.mood = 0;

      // Recalculate Max Energy
      this.recalcMaxEnergy();

      let newDay = this.day + steps;
      let cardsToAdd = 0;

      // === WORK LOGIC ===
      // Работа выматывает.
      let workedToday = false;
      if (this.job) {
          const jobEnergyCost = this.job.energy || 1; // По умолчанию 1
          if (this.job.statBonus) {
              this.addStatExp(this.job.statBonus, 1);
          }
          if (this.energy >= jobEnergyCost) {
              this.energy -= jobEnergyCost;
              workedToday = true;
          } else {
              this.addLog(`Прогул работы! Нет сил (нужно ${jobEnergyCost}⚡).`);
          }
      }

      // New Month Logic
      if (newDay > 30) {
          newDay = newDay - 30;
          this.currentMonth++;
          
          this.addLog(`=== МЕСЯЦ ${this.currentMonth} ===`);

          // === LIVING COSTS (Еда и жилье) ===
          // Базовая стоимость жизни $50. Растет с курсом.
          const livingCostBase = 50;
          const livingCostRub = this.getRubCost(livingCostBase);

          if (this.money >= livingCostRub) {
              this.money -= livingCostRub;
              this.addLog(`Расходы на жизнь: -${livingCostRub}₽`);
          } else {
              this.addLog(`Денег на еду нет! (-${livingCostRub}₽)`);
              this.mood -= 30; // Сильный удар по морали
              this.money = 0; // Банкрот (условно)
              if (this.mood <= 0) this.addLog("Вы на дне. Пора что-то менять.");
          }

          // === SALARY ===
          if (this.job) {
              // Зарплата отстает от инфляции (SALARY_LAG)
              // Если курс 100, а лаг 0.6, то платим как по курсу 60.
              let salary = Math.floor(this.job.base_salary * this.exchangeRate * CONFIG.ECONOMY.SALARY_LAG);

              this.money += salary;
              this.addLog(`Зарплата (${this.job.name}): +${salary}₽`);
          }

          this.energy = this.maxEnergy;
          this.generateMonthEvents();

          // Taxes
          const tax = this.getRubCost(CONFIG.ECONOMY.TAX_BASE);
          if (this.money >= tax) {
             this.money -= tax;
             this.addLog(`Налоги (${tax}₽) оплачены.`);
          } else {
             this.addLog("Налоги не оплачены! Проблемы с законом.");
             // TODO: Add wanted level logic
          }

          // Bank Interest
          if (this.bankDebt > 0) {
              const interest = Math.ceil(this.bankDebt * CONFIG.BANK.INTEREST_RATE);
              this.bankDebt += interest;
              this.addLog(`Банк: % по кредиту -${interest}₽`);
          }

          cardsToAdd += 3;
          this.addLog("Бонус месяца: +3 Карты!");
      } else {
          // Normal turn
          if (this.energy < this.maxEnergy) this.energy++;
          
          if (newDay % 7 === 0) {
              cardsToAdd += 1;
              this.addLog("Недельный бонус: +1 Карта!");
          }
      }

      this.day = newDay;

      // Job Perks
      if (this.job && this.job.id === 'janitor') {
           if (Math.random() < 0.3) {
               const find = this.getLocalCost(0.1);
               this.money += find;
               this.addLog(`Дворник: Нашел ${find}₽ в снегу!`);
           }
      }

      if (cardsToAdd > 0) this.drawHand(cardsToAdd);

      this.processEvent();
      const business = useBusinessStore();
      business.processDay();
      this.processBankDeposit();
    },

    getRubCost(baseCost) {
        return Math.floor(baseCost * this.exchangeRate);
    },

    getLocalCost(baseCost) {
        return Math.floor(baseCost * this.exchangeRate * CONFIG.ECONOMY.LOCAL_INFLATION);
    },

    getSalary(baseSalary) {
        return Math.floor(baseSalary * this.exchangeRate * CONFIG.ECONOMY.SALARY_LAG);
    },

    processEvent() {
      const evtType = this.dayEvents[this.day] || 'empty';
      let evt = null;

      if (evtType === 'bad') {
          evt = Events.getRandom('bad', this);
          if (evt && this.activeBuffs.some(b => b.id === 'shield')) {
              this.addLog(`ОТБИТО: ${evt.text}`);
              // Remove shield (consumable)
              const idx = this.activeBuffs.findIndex(b => b.id === 'shield');
              if (idx !== -1) this.activeBuffs.splice(idx, 1);
              return;
          }
      } else if (evtType === 'good') {
          evt = Events.getRandom('good', this);
      } else if (evtType === 'neutral') {
          evt = Events.getRandom('neutral', this);
      }

      if (evt) {
          // Localize the event text using i18n global instance
          // For interactive events, textKey already points to events.id.text
          // For passive events, textKey points to events.id (which is a string in ru.json)
          const text = i18n.global.t(evt.textKey);

          if (evt.isInteractive) {
              this.isEventLocked = true;
              // Interactive event: Add notification with choices
              this.addNotification({
                  ...evt,
                  message: text,
                  // We preserve 'choices' from evt
              });

          } else {
              // Passive event: Effects already applied in Events.getRandom -> processPassiveEvent

              // Construct changes object for notification/log
              const changes = {};
              if (evt.moneyChange) changes.moneyChange = evt.moneyChange;
              if (evt.dollarChange) changes.dollarChange = evt.dollarChange;
              if (evt.energyChange) changes.energyChange = evt.energyChange;
              if (evt.moodChange) changes.moodChange = evt.moodChange;

          this.addLog(text, evt.type, evt.rarity, changes);
          }
      }
    },

    resolveEventChoice(notificationId, choiceId) {
        // Find notification
        const notif = this.notifications.find(n => n.id === notificationId);
        if (!notif) return;

        // Find choice
        const choice = notif.choices.find(c => c.id === choiceId);
        if (!choice) return;

        // Check requirements again just in case
        if (choice.req && !choice.req(this)) {
            this.addLog("Не выполнены условия для этого выбора!");
            return;
        }

        // Apply effect
        let changes = {};
        if (choice.effect) {
             const res = choice.effect(this);
             if (res) changes = res;
        }

        // Remove notification
        this.removeNotification(notificationId);
    },

    marketFluctuation() {
      // Stocks
      this.stocks.forEach(stock => {
          const change = 1 + (Math.random() - 0.5) * 0.2;
          stock.price = Math.floor(stock.price * change);
          if (stock.price < 10) stock.price = 10;
      });

      // Currency Control
      const volatility = CONFIG.ECONOMY.VOLATILITY;
      const bias = CONFIG.ECONOMY.INFLATION_BIAS;

      // Формула: Текущий * (Биас + (Рандом - 0.5) * Волатильность)
      const change = bias + (Math.random() - 0.25) * volatility;

      // this.exchangeRate = Math.floor(this.exchangeRate * change);
      this.exchangeRate = Math.floor(this.exchangeRate * change * 100) / 100;
      console.log(change)
      // if(this.exchangeRate < 6) this.exchangeRate = 6;

      if (Math.random() < CONFIG.ECONOMY.BLACK_TUESDAY_CHANCE) {
           this.addLog("ЧЕРНЫЙ ВТОРНИК! Рубль обвалился!");
           // Гиперинфляционный скачок
           this.exchangeRate = Math.floor(this.exchangeRate * 2.5);
      }
    },

    processBusiness() {
      // Placeholder for business logic
    },

    processBankDeposit() {
      if (this.bankDeposit > 0) {
          const profit = Math.ceil(this.bankDeposit * CONFIG.BANK.DEPOSIT_RATE);
          this.bankDeposit += profit;
      }
    },
    
    playCard(index) {
        const cardId = this.hand[index];
        const card = CARDS_DB[cardId];
        
        if (this.energy < card.cost) {
            this.addLog("Не хватает энергии!");
            return;
        }

        this.energy -= card.cost;
        this.hand.splice(index, 1);
        this.applyCardEffect(card);
        this.addLog(`Сыграно: ${card.name}`);
    },

    applyCardEffect(card) {
        if (card.type === 'move') {
            this.movePlayer(card.val);
        } else if (card.type === 'energy') {
            this.energy += card.val;
            this.mood += card.mood || 0;
            if (this.energy > 5) this.energy = 5; // Cap energy?
        } else if (card.type === 'market') {
            const stock = this.stocks.find(s => s.id === card.target);
            if (stock) {
                stock.price = Math.floor(stock.price * card.val);
                this.addLog(`${stock.name}: цена изменилась.`);
            }
        } else if (card.type === 'buff') {
            if (card.effect === 'shield') {
                this.applyBuff({
                    id: 'shield',
                    name: 'Щит',
                    duration: 999, // Permanent until used
                    effect: 'shield',
                    value: 1
                });
                this.addLog("Щит активирован!");
            }
        }
    },

    applyBuff(buff) {
        console.log(buff)
        // activeBuffs: [], // Array of objects: { id, duration, effect, value, name }
        // Remove existing buff of same type if not stackable?
        // Or same ID.
        const existingIdx = this.activeBuffs.findIndex(b => b.id === buff.id);

        if (existingIdx !== -1) {
             this.activeBuffs[existingIdx] = { ...buff }; // Refresh
        } else {
             this.activeBuffs.push({ ...buff });
        }

        // Apply immediate effect if needed (e.g. max_energy calculation update)
        // But max_energy is recalculated in movePlayer.
        // If we want it to be visible immediately, we should trigger recalculation or update it here.
        if (buff.effect === 'max_energy') {
             this.recalcMaxEnergy();
        }
    },

        recalcMaxEnergy() {
        let base = 3;
        if (this.inventory.strength || this.inventory.gym) base = 4;

        let limit = 99;
        if (this.mood < 30) {
            limit = 1;
        } else if (this.mood < 60) {
            limit = 2;
        }

        let bonus = 0;
        // Sum up all active max_energy buffs
        this.activeBuffs.forEach(b => {
            if (b.effect === 'max_energy') bonus += b.value;
        });

        // Apply mood limit to base energy only
        let effectiveBase = base;
        if (limit < base) effectiveBase = limit;

        this.maxEnergy = effectiveBase + bonus;
    },

    // Actions for education
    study(educationId) {
        const edu = EDUCATION_DB[educationId];
        if (!edu) return;

        // Check already learned
        if (this.education[educationId]) {
            this.addLog('Это образование у вас уже есть.');
            return;
        }

        // Check requirements
        if (!this.checkRequirements(edu.req)) {
            this.addLog('Не выполнены требования для обучения!');
            return;
        }

        // Check cost
        let canAfford = false;
        if (edu.currency === 'dollars') {
            if (this.dollars >= edu.cost) {
                this.dollars -= edu.cost;
                canAfford = true;
            }
        } else {
            const costRub = edu.cost; // Or adjusted by inflation? Keeping flat for now as in DB
            if (this.money >= costRub) {
                this.money -= costRub;
                canAfford = true;
            }
        }

        if (canAfford) {
            this.education[educationId] = true;

            // Apply Stats
            if (edu.stats) {
                for(const [key, val] of Object.entries(edu.stats)) {
                    if (key === 'fake') continue; // Flag
                    // Give full levels for education
                    this.addStatExp(key, val * XP_PER_LEVEL);
                }
            }

            this.addLog(`Обучение завершено: ${edu.name}`);
        } else {
            this.addLog('Не хватает денег на обучение.');
        }
    },

    checkRequirements(req) {
        if (!req) return true;
        for (const [key, val] of Object.entries(req)) {
            // Check stats
            if (this.stats[key] !== undefined) {
                if (this.stats[key] < val) return false;
            }
            // Check inventory/flags
            else if (this.inventory[key] !== undefined) {
                 if (!this.inventory[key]) return false;
            }
            // Check education
            else if (EDUCATION_DB[key]) {
                 if (!this.education[key]) return false;
            }
            // Check other flags like 'english', 'license' if they are derived from education
            else {
                 // Try to find if any owned education gives this perk
                 const hasPerk = Object.keys(this.education).some(eduId => {
                     // Only check if we actually have this education (value is true)
                     if (!this.education[eduId]) return false;

                     const e = EDUCATION_DB[eduId];
                     return e && e.perk && e.perk.code === key;
                 });
                 if (!hasPerk && !this.inventory[key]) return false;
            }
        }
        return true;
    },

    getJob(jobId) {
        const job = JOBS_DB.find(j => j.id === jobId);
        if (!job) return;

        if (this.checkRequirements(job.req)) {
            this.job = job;
            this.addLog(`Вы устроились: ${job.name}`);
        } else {
            this.addLog('Вы не подходите для этой работы.');
        }
    },

    // --- PC ACTIONS ---

    getPcFreeSpace() {
        if (!this.pcBuild.hdd) return 0;
        let used = 0;
        this.pcBuild.software.forEach(id => {
            const s = PC_PARTS.software.find(x => x.id === id);
            if (s) used += s.space;
        });
        return this.pcBuild.hdd.capacity - used;
    },

    getPcPower() {
        let score = 0;
        const b = this.pcBuild;
        if (b.cpu) score += (b.cpu.performance * 10);
        if (b.gpu) score += (b.gpu.performance * 10);
        if (b.hdd) score += Math.floor(b.hdd.capacity / 2);
        if (b.monitor) score += (b.monitor.quality * 5);
        if (b.sound) score += (b.sound.quality * 3);
        if (b.disk_drive) score += (b.disk_drive.speed * 3);
        if (b.modem) score += (b.modem.speed * 5);
        return score;
    },

    buyPcPart(category, partId) {
        const partsList = PC_PARTS[category];
        if (!partsList) return;
        const part = partsList.find(p => p.id === partId);
        if (!part) return;

        // Check if already owned
        if (this.pcBuild[category] && this.pcBuild[category].id === partId) {
            this.addLog("Эта деталь уже установлена.");
            return;
        }

        const cost = part.base_cost;
        if (this.dollars >= cost) {
            this.dollars -= cost;

            // Sell old
            if (this.pcBuild[category] && this.pcBuild[category].base_cost > 0) {
                const refund = Math.floor(this.pcBuild[category].base_cost / 2);
                this.dollars += refund;
                this.addLog(`Продано старое: +${refund}$`);
            }

            this.pcBuild[category] = part;
            this.addLog(`Куплено: ${part.name}`);
        } else {
            this.addLog("Не хватает долларов!");
        }
    },

    buySoftware(softId) {
        const soft = PC_PARTS.software.find(s => s.id === softId);
        if (!soft) return;

        if (this.pcBuild.software.includes(softId)) return;

        // Checks
        if (this.getPcFreeSpace() < soft.space) {
            this.addLog("Нет места на диске!");
            return;
        }

        if (this.dollars >= soft.base_cost) {
            this.dollars -= soft.base_cost;
            this.pcBuild.software.push(softId);
            this.addLog(`Установлен софт: ${soft.name}`);
        } else {
            this.addLog("Не хватает долларов!");
        }
    },

    doPcTask(taskId) {
        const task = PC_TASKS.find(t => t.id === taskId);
        if (!task) return;

        if (this.energy >= task.energy) {
            this.energy -= task.energy;
            const reward = this.getSalary(task.base_reward);
            this.money += reward;
            this.addLog(`Выполнено: ${task.name} (+${reward}₽)`);
        } else {
            this.addLog("Нет энергии!");
        }
    },

    connectBbs(bbsId) {
        const cost = this.getRubCost(5);
        if (this.money >= cost) {
            this.money -= cost;
            this.currentBbs = BBS_LIST.find(b => b.id === bbsId);
            this.addLog(`Подключено к ${this.currentBbs.name} (-${cost}₽)`);
        } else {
            this.addLog("Нет денег на звонок.");
        }
    },

    disconnectBbs() {
        this.currentBbs = null;
    },

    bbsAction(index) {
        if (!this.currentBbs) return;
        const item = this.currentBbs.content[index];
        if (!item) return;

        if (this.energy >= item.energy) {
            this.energy -= item.energy;

            if (item.type === 'rumor') {
                if (item.effect && item.effect.type === 'market') {
                    const stock = this.stocks.find(s => s.id === item.effect.target);
                    if (stock) {
                        stock.price = Math.floor(stock.price * item.effect.val);
                        this.addLog(`ИНСАЙД: ${stock.name} теперь ${stock.price}₽`);
                    }
                } else {
                    this.addLog("Слух услышан.");
                }
            } else if (item.type === 'news') {
                this.addLog(`Новости: ${item.text}`);
            } else if (item.type === 'file') {
                 if (this.getPcFreeSpace() >= item.size) {
                     // Virus check
                     const roll = Math.random();
                     const hasAntivirus = this.pcBuild.software.includes('app_antivirus');
                     const risk = hasAntivirus ? item.risk / 2 : item.risk;

                     if (roll < risk) {
                         this.addLog("ВИРУС! Диск отформатирован!");
                         this.pcBuild.software = [];
                         this.disconnectBbs();
                     } else {
                         if (!this.pcBuild.software.includes(item.id)) {
                             this.pcBuild.software.push(item.id);
                             this.addLog(`Скачано: ${item.name}`);
                         } else {
                             this.addLog("Файл уже есть.");
                         }
                     }
                 } else {
                     this.addLog("Нет места на диске!");
                 }
            } else if (item.type === 'job') {
                 // Hack job?
                 // For now just money reward if cpu req met
                 if (this.pcBuild.cpu && this.pcBuild.cpu.performance >= (item.req_cpu || 0)) {
                      const reward = this.getSalary(item.base_reward);
                      this.money += reward;
                      this.addLog(`Хакерский заказ выполнен: +${reward}₽`);
                 } else {
                      this.addLog("Слабый CPU для этого хака.");
                 }
            }
        } else {
            this.addLog("Нет энергии!");
        }
    }
  }
});
