import { defineStore } from 'pinia';
import { useGameStore } from './game';
import { BUSINESS_DB } from '@/data/business';

export const useBusinessStore = defineStore('business', {
    state: () => ({
        businesses: [], // { id, type, name, income, level, risk, protection }
    }),
    getters: {
        hasBusinesses: (state) => state.businesses.length > 0,
        totalIncome: (state) => {
            return state.businesses.reduce((total, biz) => {
                const data = BUSINESS_DB[biz.type];
                return total + (data ? data.income : 0);
            }, 0);
        },
        totalRisk: (state) => {
            return state.businesses.reduce((total, biz) => {
                const data = BUSINESS_DB[biz.type];
                return total + (data ? data.risk : 0);
            }, 0);
        },
    },
    actions: {
        buyBusiness(businessId) {
            const game = useGameStore();
            const bizData = BUSINESS_DB[businessId];

            if (!bizData) return;

            if (bizData.currency === 'dollars') {
                if (game.dollars >= bizData.cost) {
                    game.dollars -= bizData.cost;
                    this.businesses.push({
                        id: Date.now(),
                        type: businessId,
                        name: bizData.name
                    });
                    game.addLog(`Куплен бизнес: ${bizData.name}`);
                } else {
                    game.addLog('Не хватает долларов на бизнес!');
                }
            } else {
                if (game.money >= bizData.cost) {
                    game.money -= bizData.cost;
                    this.businesses.push({
                        id: Date.now(),
                        type: businessId,
                        name: bizData.name
                    });
                    game.addLog(`Куплен бизнес: ${bizData.name}`);
                } else {
                    game.addLog('Не хватает денег на бизнес!');
                }
            }
        },
        processDay() {
            if (!this.hasBusinesses) return;

            const game = useGameStore();

            if (this.totalIncome > 0) {
                game.money += this.totalIncome;
                game.addLog(`Бизнес: +${this.totalIncome}₽`);
            }

            if (game.day % 7 === 5 && this.businesses.length > 0) {
                this.triggerRacket();
            }
        },
        triggerRacket() {
            const game = useGameStore();
            game.addLog(`❗ БРАТКИ! Интерес: ${this.totalRisk}`);

            const tribute = this.totalRisk * 25;

            if (game.money >= tribute) {
                game.money -= tribute;
                game.addLog(`Пришлось отстегнуть браткам: -${tribute}₽`);
            } else {
                game.money = 0;
                game.addLog(`Братки забрали всё из кассы! (0₽)`);
            }
        },
    },
});
