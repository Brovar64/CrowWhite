import { defineStore } from 'pinia';
import { CONFIG } from '../data/config';
import { CARDS_DB } from '../data/cards';
import { ASSETS_DB, JOBS_DB } from '../data/jobs';
import { useBusinessStore } from '../stores/business';
import { EDUCATION_DB } from '../data/education';
import { PROPERTY_DB } from '../data/property';
import { PC_PARTS, PC_TASKS, BBS_LIST } from '../data/pc_data';
import { Events } from '../data/events';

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
    education: {},
    property: {},
    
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
    activeBuffs: [],
    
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
    
    // Logs
    logs: []
  }),

  actions: {
    addLog(msg) {
      const dateStr = `[День ${this.day}]`;
      this.logs.push(`${dateStr} ${msg}`);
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
      if (this.mood < 0) this.mood = 0;

      // Penalty Check
      if (this.mood < 30) {
          if (this.maxEnergy > 1) this.addLog("Депрессия... Сил нет.");
          this.maxEnergy = 1;
      } else if (this.mood < 60) {
          if (this.maxEnergy > 2) this.addLog("Настроение паршивое.");
          this.maxEnergy = 2;
      } else {
           this.maxEnergy = (this.job && this.job.id === 'loader') ? 4 : 3;
      }

      let newDay = this.day + steps;
      let cardsToAdd = 0;

      // New Month Logic
      if (newDay > 30) {
          newDay = newDay - 30;
          this.currentMonth++;
          
          this.money -= 100; // Living costs
          
          // Salary
          if (this.job) {
              const salary = this.getSalary(this.job.base_salary);
              this.money += salary;
              this.addLog(`Зарплата (${this.job.name}): +${salary}₽`);
          }

          this.energy = this.maxEnergy;
          this.generateMonthEvents();

          this.addLog(`=== МЕСЯЦ ${this.currentMonth} ===`);
          
          // Taxes
          const tax = this.getRubCost(CONFIG.ECONOMY.TAX_BASE);
          this.money -= tax;
          this.addLog(`Налоги (${tax}₽) оплачены.`);

          // Bank Interest
          if (this.bankDebt > 0) {
              const interest = Math.ceil(this.bankDebt * CONFIG.BANK.INTEREST_RATE);
              this.bankDebt += interest;
              this.addLog(`Банк начислил % по кредиту: ${interest}₽`);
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
      this.marketFluctuation();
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
          evt = Events.getRandom('bad');
          if (this.activeBuffs.includes('shield')) {
              this.addLog(`ОТБИТО: ${evt.text}`);
              this.activeBuffs = this.activeBuffs.filter(b => b !== 'shield');
              return;
          }
      } else if (evtType === 'good') {
          evt = Events.getRandom('good');
      } else if (evtType === 'neutral') {
          evt = Events.getRandom('neutral');
      }

      if (evt) {
          this.addLog(evt.text);
          if (evt.money) this.money += evt.money;
          if (evt.energy) {
              this.energy += evt.energy;
              if (this.energy > 5) this.energy = 5;
              if (this.energy < 0) this.energy = 0;
          }
      }
    },

    marketFluctuation() {
      // Stocks
      this.stocks.forEach(stock => {
          const change = 1 + (Math.random() - 0.5) * 0.2;
          stock.price = Math.floor(stock.price * change);
          if (stock.price < 10) stock.price = 10;
      });

      // Currency
      const change = 1 + (Math.random() - 0.45) * 0.2;
      this.exchangeRate = Math.floor(this.exchangeRate * change);
      if(this.exchangeRate < 10) this.exchangeRate = 10;

      if (Math.random() < CONFIG.ECONOMY.BLACK_TUESDAY_CHANCE) {
           this.addLog("ЧЕРНЫЙ ВТОРНИК! Рубль обвалился!");
           this.money = Math.floor(this.money / 2);
           this.exchangeRate = Math.floor(this.exchangeRate * 2);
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
                this.activeBuffs.push('shield');
                this.addLog("Щит активирован!");
            }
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
