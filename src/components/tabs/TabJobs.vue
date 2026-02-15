<template>
  <div class="jobs-tab">
    <div class="header">
      <h3>Рынок Труда</h3>
      <p>Работа не волк, но кушать хочется. Зарплата раз в месяц.</p>
      <div v-if="game.job" class="current-job">
        <strong>Вы работаете:</strong> {{ game.job.name }} ({{ getSalary(game.job.base_salary) }}₽)
      </div>
      <div v-else class="current-job empty">
        <strong>Безработный</strong> (Тунеядец)
      </div>
    </div>

    <div class="jobs-list">
      <div 
        v-for="job in jobsList" 
        :key="job.id" 
        class="job-card"
        :class="{ 
            active: game.job && game.job.id === job.id, 
            disabled: !canApply(job) && !(game.job && game.job.id === job.id)
        }"
      >
        <div class="job-info">
          <div class="job-header">
            <h4>{{ job.name }}</h4>
            <span class="salary-badge">~{{ getSalary(job.base_salary) }}₽</span>
          </div>
          
          <p class="desc">{{ job.desc }}</p>
          
          <div class="perk" v-if="job.perk">
            <span class="perk-icon">✨</span>
            <span class="perk-name">{{ job.perk.name }}:</span> 
            <span class="perk-desc">{{ job.perk.desc }}</span>
          </div>

          <div class="reqs" v-if="job.req && Object.keys(job.req).length > 0">
             <small>Требования: 
               <span 
                 v-for="(val, k) in job.req" 
                 :key="k" 
                 :class="checkReq(k, val) ? 'ok' : 'fail'"
               >
                 {{ getStatName(k) }} {{ typeof val === 'boolean' ? '' : val }}
               </span>
             </small>
          </div>
        </div>

        <div class="job-action">
          <button 
            v-if="game.job && game.job.id === job.id" 
            class="applied-btn" 
            disabled
          >
            Устроен
          </button>
          <button 
            v-else 
            @click="apply(job.id)" 
            :disabled="!canApply(job)"
            class="apply-btn"
          >
            Устроиться
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '@/stores/game';
import { JOBS_DB } from '@/data/jobs';

const game = useGameStore();

const jobsList = computed(() => JOBS_DB);

function canApply(job) {
    return game.checkRequirements(job.req);
}

function checkReq(key, val) {
    // Basic check using store logic
    if (game.stats[key] !== undefined) return game.stats[key] >= val;
    if (game.education[key]) return true;
    if (game.inventory[key]) return true;
    
    return game.checkRequirements({ [key]: val });
}

function apply(id) {
    game.getJob(id);
}

function getSalary(base) {
    return game.getSalary(base);
}

function getStatName(key) {
    const map = {
        strength: 'Сила',
        intel: 'Интеллект',
        charisma: 'Харизма',
        economy: 'Коммерция',
        tech: 'Техника',
        authority: 'Авторитет',
        driver_exp: 'Стаж вождения',
        boxing: 'Бокс',
        license: 'Права',
        english: 'Английский',
        degree: 'Высшее',
        manager: 'Менеджмент'
    };
    return map[key] || key;
}
</script>

<style scoped>
.jobs-tab {
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 100%;
    padding: 10px;
    box-sizing: border-box;
}
.header {
    border-bottom: 1px solid #555;
    padding-bottom: 5px;
}
.header h3 {
    margin: 0 0 5px 0;
}
.header p {
    margin: 0;
    font-size: 0.9em;
    color: #666;
}
.current-job {
    background: #e0f7fa;
    padding: 8px;
    border: 1px dashed #006064;
    margin-top: 5px;
    color: #006064;
    border-radius: 4px;
}
.current-job.empty {
    background: #fff3e0;
    border-color: #ff9800;
    color: #e65100;
}
.jobs-list {
    overflow-y: auto;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.job-card {
    border: 1px solid #ccc;
    padding: 10px;
    background: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 4px;
    box-shadow: 1px 1px 3px rgba(0,0,0,0.1);
}
.job-card.active {
    background: #e8f5e9;
    border-color: #4caf50;
    border-width: 2px;
}
.job-card.disabled {
    background: #f9f9f9;
    opacity: 0.7;
}
.job-info {
    flex: 1;
    margin-right: 10px;
}
.job-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
}
.job-header h4 {
    margin: 0;
    color: #333;
    font-size: 1.1em;
}
.salary-badge {
    background: #2e7d32;
    color: white;
    padding: 2px 6px;
    border-radius: 10px;
    font-size: 0.85em;
    font-weight: bold;
}
.desc {
    font-size: 0.9em;
    color: #555;
    margin: 2px 0 5px 0;
    font-style: italic;
}
.perk {
    font-size: 0.85em;
    color: #1565c0;
    margin-bottom: 5px;
    background: #e3f2fd;
    display: inline-block;
    padding: 2px 5px;
    border-radius: 3px;
}
.perk-name {
    font-weight: bold;
    margin-right: 3px;
}
.reqs {
    margin-top: 4px;
}
.reqs small {
    font-size: 0.8em;
    color: #666;
}
.ok { color: green; font-weight: bold; margin-right: 5px; }
.fail { color: red; text-decoration: line-through; margin-right: 5px; opacity: 0.7; }

.apply-btn {
    background: #2196f3;
    color: white;
    border: 1px solid #1976d2;
    padding: 6px 12px;
    cursor: pointer;
    border-radius: 4px;
    font-weight: bold;
}
.apply-btn:disabled {
    background: #ccc;
    border-color: #bbb;
    color: #777;
    cursor: not-allowed;
}
.apply-btn:hover:not(:disabled) {
    background: #1e88e5;
}
.applied-btn {
    background: #4caf50;
    color: white;
    border: 1px solid #388e3c;
    padding: 6px 12px;
    border-radius: 4px;
    font-weight: bold;
    cursor: default;
}
</style>
