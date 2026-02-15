<template>
  <div class="business-tab">
    <div class="header">
      <h3>Бизнес и Рэкет</h3>
      <p>Вкладывай деньги, пока инфляция не съела. Крыша обязательна.</p>
      <div class="biz-stats">
        <span>Доход: {{ income }}₽/день</span>
        <span>Риск: {{ risk }}/10</span>
      </div>
    </div>

    <div class="biz-list">
      <div 
        v-for="biz in businessList" 
        :key="biz.id" 
        class="biz-card"
        :class="{ owned: isOwned(biz.id) }"
      >
        <div class="biz-info">
          <h4>{{ biz.name }}</h4>
          <p class="desc">{{ biz.desc }}</p>
          <div class="biz-meta">
            <span class="income-badge">💰 +{{ biz.income }}₽</span>
            <span class="risk-badge">🔥 Риск: {{ biz.risk }}</span>
          </div>
          <div class="reqs" v-if="biz.req && Object.keys(biz.req).length">
             <small>Требования: 
               <span 
                 v-for="(val, k) in biz.req" 
                 :key="k" 
                 :class="checkRequirement(k, val) ? 'ok' : 'fail'"
               >
                 {{ k }}: {{ val }} 
               </span>
             </small>
          </div>
        </div>

        <div class="biz-action">
           <button 
             @click="buy(biz)" 
             :disabled="!canBuy(biz)"
             class="buy-btn"
           >
             {{ getCostString(biz) }}
           </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '@/stores/game';
import { useBusinessStore } from '@/stores/business';
import { BUSINESS_DB } from '@/data/business';

const game = useGameStore();
const businessStore = useBusinessStore();

const businessList = computed(() => BUSINESS_DB);
const income = computed(() => businessStore.totalIncome || 0);
const risk = computed(() => businessStore.totalRisk || 0);

function isOwned(id) {
  // If we had a list of owned businesses in businessStore, we'd check it here
  return businessStore.ownedBusinesses && businessStore.ownedBusinesses.some(b => b.id === id);
}

function checkRequirement(key, val) {
    // Check stats
    if (game.stats[key] !== undefined) return game.stats[key] >= val;
    // Check education
    if (game.education[key]) return true;
    // Check inventory
    if (game.inventory[key]) return true;
    
    // Fallback to game store helper (handles perks etc)
    return game.checkRequirements({ [key]: val });
}

function canBuy(biz) {
  // Check money
  if (biz.currency === 'dollars') {
     if (game.dollars < biz.cost) return false;
  } else {
     if (game.money < biz.cost) return false;
  }
  
  // Check requirements
  if (biz.req) {
      if (!game.checkRequirements(biz.req)) return false;
  }
  
  return true;
}

function buy(biz) {
  // We need to implement buy logic in businessStore or here
  // For now, assuming businessStore has action
  if (businessStore.buyBusiness) {
      businessStore.buyBusiness(biz);
  } else {
      // Fallback implementation if store action missing
      if (biz.currency === 'dollars') {
          game.dollars -= biz.cost;
      } else {
          game.money -= biz.cost;
      }
      game.addLog(`Куплен бизнес: ${biz.name}`);
      // Add to owned...
  }
}

function getCostString(biz) {
  return `${biz.cost}${biz.currency === 'dollars' ? '$' : '₽'}`;
}
</script>

<style scoped>
.business-tab {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
}

.header {
  background: #fdf5e6;
  border: 1px solid #dba;
  padding: 10px;
}

.biz-stats {
  font-weight: bold;
  margin-top: 5px;
  display: flex;
  gap: 15px;
}

.biz-list {
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.biz-card {
  border: 1px solid #999;
  background: #fff;
  padding: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 2px 2px 0 #ccc;
}

.biz-info h4 {
  margin: 0;
  color: #b22222;
}

.desc {
  font-size: 0.85em;
  color: #555;
  margin: 3px 0;
}

.biz-meta {
  display: flex;
  gap: 10px;
  font-size: 0.9em;
  margin-bottom: 3px;
}

.income-badge { color: green; font-weight: bold; }
.risk-badge { color: red; font-weight: bold; }

.reqs small {
  font-size: 0.75em;
  color: #666;
}

.ok { color: green; }
.fail { color: red; text-decoration: line-through; }

.buy-btn {
  background: #ffcc00;
  border: 1px solid #c90;
  padding: 5px 10px;
  cursor: pointer;
  font-weight: bold;
}
.buy-btn:disabled {
  background: #eee;
  border-color: #ccc;
  color: #999;
  cursor: not-allowed;
}
</style>
