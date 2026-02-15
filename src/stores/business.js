import { defineStore } from 'pinia';
import { useGameStore } from './game';
import { BUSINESS_DB } from '../data/business';

export const useBusinessStore = defineStore('business', {
    state: () => ({
        ownedBusinesses: [], // Array of { id, type, name, income, level, risk, protection }
    }),
    getters: {
        totalIncome: (state) => {
            return state.ownedBusinesses.reduce((total, owned) => {
                const data = BUSINESS_DB[owned.type];
                return total + (data ? data.income : 0);
            }, 0);
        },
        totalRisk: (state) => {
            return state.ownedBusinesses.reduce((total, owned) => {
                const data = BUSINESS_DB[owned.type];
                return total + (data ? data.risk : 0);
            }, 0);
        },
    },
    actions: {
        buyBusiness(biz) {
            const game = useGameStore();
            // Use passed object or lookup
            const bizData = typeof biz === 'string' ? BUSINESS_DB[biz] : biz;

            if (!bizData) return;

            // Check if already owned (unique business check)
            if (this.ownedBusinesses.some(b => b.type === bizData.id)) {
                game.addLog('Этот бизнес уже куплен!');
                return;
            }

            // Check requirements
            if (bizData.req && !game.checkRequirements(bizData.req)) {
                game.addLog('Не выполнены требования для этого бизнеса!');
                return;
            }

            // Check Money
            let canAfford = false;
            if (bizData.currency === 'dollars') {
                if (game.dollars >= bizData.cost) {
                    game.dollars -= bizData.cost;
                    canAfford = true;
                }
            } else {
                if (game.money >= bizData.cost) {
                    game.money -= bizData.cost;
                    canAfford = true;
                }
            }

            if (canAfford) {
                 this.ownedBusinesses.push({
                    id: Date.now(),
                    type: bizData.id,
                    name: bizData.name
                });
                game.addLog(`Куплен бизнес: ${bizData.name}`);

                // Add stat/XP for buying business?
                // Example: economy exp
                game.addStatExp('economy', 50);

            } else {
                game.addLog('Не хватает денег на бизнес!');
            }
        },
        processDay() {
            if (this.ownedBusinesses.length === 0) return;

            const game = useGameStore();
            const income = this.totalIncome;

            if (income > 0) {
                // Apply inflation lag or partial income?
                // For now full income
                game.money += income;
                game.addLog(`Бизнес: +${income}₽`);
            }

            // Racket chance logic
            // Every day small chance based on risk? Or fixed day?
            if (game.day % 7 === 5) {
                this.triggerRacket();
            }
        },
        triggerRacket() {
            const game = useGameStore();
            const risk = this.totalRisk;
            if (risk <= 0) return;

            // If has "roof" (security), risk is lower
            // Check inventory or property for roof?
            // For now simple logic

            // Base tribute depends on risk
            const tribute = risk * 50;
            // Scaled by inflation?
            const tributeRub = game.getRubCost(tribute);

            game.addLog(`❗ БРАТКИ! Наезд на бизнес (Риск: ${risk})`);

            if (game.money >= tributeRub) {
                game.money -= tributeRub;
                game.addLog(`Пришлось отстегнуть крыше: -${tributeRub}₽`);
            } else {
                // If not enough money, they take what you have and maybe damage business?
                const taken = game.money;
                game.money = 0;
                game.addLog(`Братки забрали всё из кассы! (-${taken}₽)`);
                game.mood -= 20;
            }
        },
    },
});
