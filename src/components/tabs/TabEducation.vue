<template>
  <div class="education-tab">
    <div class="header">
      <h3>Образование и Курсы</h3>
      <p>Знания - сила. А диплом - пропуск в жизнь.</p>
    </div>

    <div class="edu-list">
      <div 
        v-for="(edu, key) in educationList" 
        :key="key" 
        class="edu-card"
        :class="{ owned: hasEducation(key), disabled: !canStudy(key) && !hasEducation(key) }"
      >
        <div class="edu-info">
          <h4>{{ edu.name }}</h4>
          <p class="desc">{{ edu.desc }}</p>
          
          <div class="perk" v-if="edu.perk">
            <strong>Бонус:</strong> {{ edu.perk.name }} 
            <span class="perk-desc">({{ edu.perk.desc }})</span>
          </div>

          <div class="stats" v-if="edu.stats">
             <span v-for="(val, k) in edu.stats" :key="k" class="stat-badge">
               {{ getStatName(k) }}: +{{ val }}
             </span>
          </div>

          <div class="reqs" v-if="edu.req && Object.keys(edu.req).length > 0 && !hasEducation(key)">
             <small>Требования: 
               <span 
                 v-for="(val, k) in edu.req" 
                 :key="k" 
                 :class="checkRequirement(k, val) ? 'ok' : 'fail'"
               >
                 {{ getStatName(k) }} {{ val }}
               </span>
             </small>
          </div>
        </div>
        
        <div class="edu-action">
          <div v-if="hasEducation(key)" class="status-owned">
            <span>ИЗУЧЕНО</span>
          </div>
          <button 
            v-else 
            @click="study(key)" 
            :disabled="!canStudy(key)"
            class="buy-btn"
          >
            {{ getCostString(edu) }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '@/stores/game';
import { EDUCATION_DB } from '@/data/education';

const game = useGameStore();

const educationList = computed(() => EDUCATION_DB);

function hasEducation(id) {
  return game.education[id];
}

function checkRequirement(key, val) {
    if (game.stats[key] !== undefined) return game.stats[key] >= val;
    if (game.education[key]) return true;
    if (game.inventory[key]) return true;
    
    // Check specific logic from store
    return game.checkRequirements({ [key]: val });
}

function canStudy(key) {
  if (hasEducation(key)) return false;
  
  const edu = EDUCATION_DB[key];
  if (!edu) return false;

  // Check money
  if (edu.currency === 'dollars') {
    if (game.dollars < edu.cost) return false;
  } else {
    if (game.money < edu.cost) return false;
  }

  // Check reqs
  return game.checkRequirements(edu.req);
}

function study(key) {
  game.study(key);
}

function getCostString(edu) {
  if (edu.cost === 0) return 'Бесплатно';
  return `${edu.cost}${edu.currency === 'dollars' ? '$' : '₽'}`;
}

function getStatName(key) {
  const map = {
    strength: 'Сила',
    intel: 'Интеллект',
    charisma: 'Харизма',
    tech: 'Техника',
    economy: 'Коммерция',
    authority: 'Авторитет',
    management: 'Менеджмент',
    law: 'Право',
    luck: 'Удача',
    prestige: 'Престиж',
    degree: 'Диплом'
  };
  return map[key] || key;
}
</script>

<style scoped>
.education-tab {
  display: flex;
  flex-direction: column;
  gap: 15px;
  height: 100%;
}

.header {
  border-bottom: 2px solid #555;
  padding-bottom: 10px;
  margin-bottom: 10px;
}

.edu-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  flex: 1;
}

.edu-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #777;
  padding: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #ccc;
  border-radius: 4px;
}

.edu-card.owned {
  background: #e8f5e9;
  border-color: #4caf50;
}

.edu-card.disabled {
  opacity: 0.8;
  background: #f5f5f5;
  border-color: #ddd;
}

.edu-info {
  flex: 1;
  margin-right: 15px;
}

.edu-info h4 {
  margin: 0 0 5px 0;
  color: #333;
  font-weight: bold;
}

.desc {
  font-size: 0.9em;
  color: #555;
  margin-bottom: 5px;
  font-style: italic;
}

.perk {
  font-size: 0.85em;
  color: #0d47a1;
  margin-bottom: 5px;
}
.perk-desc {
  color: #555;
}

.stats {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-bottom: 5px;
}

.stat-badge {
  background: #333;
  color: #fff;
  padding: 2px 6px;
  font-size: 0.75em;
  border-radius: 3px;
  font-weight: bold;
}

.reqs {
  margin-top: 5px;
  font-size: 0.8em;
}

.ok { color: green; margin-right: 5px; }
.fail { color: red; text-decoration: line-through; margin-right: 5px; opacity: 0.7; }

.buy-btn {
  background: #2196f3;
  color: white;
  border: 1px solid #1976d2;
  padding: 6px 12px;
  cursor: pointer;
  font-weight: bold;
  border-radius: 4px;
}

.buy-btn:disabled {
  background: #ccc;
  border-color: #999;
  color: #666;
  cursor: not-allowed;
}

.buy-btn:hover:not(:disabled) {
    background: #1e88e5;
}

.status-owned {
  font-weight: bold;
  color: #2e7d32;
  border: 2px solid #2e7d32;
  padding: 5px;
  transform: rotate(-10deg);
  border-radius: 4px;
}
</style>
