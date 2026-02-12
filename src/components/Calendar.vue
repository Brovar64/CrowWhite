<template>
  <div class="calendar-panel-wrapper">
    <fieldset class="calendar-panel">
        <legend>План-график</legend>
        <div class="calendar-grid-header">
            <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span>
        </div>
        <div class="calendar-grid">
            <div 
                v-for="i in 30" 
                :key="i" 
                class="cal-cell" 
                :class="{ 
                    active: i === game.day,
                    'event-bad': game.dayEvents[i] === 'bad',
                    'event-good': game.dayEvents[i] === 'good'
                }"
            >
                {{ i }}
            </div>
        </div>
    </fieldset>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game';
const game = useGameStore();
</script>

<style scoped>
.calendar-panel-wrapper {
  width: 100%;
}
.calendar-panel { background: #fff; padding: 10px; border: 2px solid #555; box-sizing: border-box; }
.calendar-grid-header { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-size: 14px; font-weight: bold; margin-bottom: 5px; color: #555; }
.calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
.cal-cell {
    aspect-ratio: 1;
    height: auto;
    border: 1px solid #ccc;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    font-weight: bold;
    background: #f9f9f9;
}
.cal-cell.active { background: #2196F3; color: white; border-color: #0d47a1; font-weight: bold; }
.cal-cell.event-bad { background-color: #ffcdd2; border-color: #ef9a9a; }
.cal-cell.event-good { background-color: #c8e6c9; border-color: #a5d6a7; }
</style>
