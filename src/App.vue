<template>
  <div class="app-container">
    <div class="main-window">
      <div class="menubar">
        <span>Файл</span><span>Опции</span><span>Помощь</span>
      </div>

      <div class="dashboard-area">
        <!-- Stats -->
        <Stats />
        
        <!-- Status Box -->
        <fieldset class="section-box status-box">
            <div class="date-info">
                День <span id="day-num">{{ game.day }}</span> (Месяц <span id="month-num">{{ game.currentMonth }}</span>)
            </div>
            <div class="today-action">
                <div class="label">Текущее событие:</div>
                <div class="value" id="today-event">{{ currentEventText }}</div>
            </div>
            <Dice @roll="game.makeTurn()" />
        </fieldset>
      </div>

      <div class="middle-area">
        <!-- Log -->
        <GameLog />

        <!-- Main Workspace -->
        <div class="main-work-area">
            <div class="tabs-bar">
                <button 
                    v-for="tab in tabs" 
                    :key="tab.id"
                    class="tab-btn" 
                    :class="{ active: currentTab === tab.id }"
                    @click="currentTab = tab.id"
                >
                    {{ tab.name }}
                </button>
            </div>

            <div class="workspace-split">
                <ContentPanel :currentTab="currentTab">
                    <component :is="activeTabComponent" />
                </ContentPanel>

                <!-- Calendar -->
                <div class="calendar-wrapper">
                  <Calendar />
                </div>
            </div>
        </div>
      </div>
      
      <!-- Hand -->
      <Hand />

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useGameStore } from './stores/game';
import Stats from './components/Stats.vue';
import Dice from './components/Dice.vue';
import GameLog from './components/GameLog.vue';
import ContentPanel from './components/ContentPanel.vue';
import Calendar from './components/Calendar.vue';
import Hand from './components/Hand.vue';

// Tabs
import TabBank from './components/tabs/TabBank.vue';
import TabStock from './components/tabs/TabStock.vue';
import TabJobs from './components/tabs/TabJobs.vue';
import TabCards from './components/tabs/TabCards.vue';
import TabBusiness from './components/tabs/TabBusiness.vue';
import TabPc from './components/tabs/TabPc.vue';
import TabEducation from './components/tabs/TabEducation.vue';
import TabProperty from './components/tabs/TabProperty.vue';

const game = useGameStore();

const currentTab = ref('bank');
const tabs = [
    { id: 'bank', name: 'Банк' },
    { id: 'stock', name: 'Биржа' },
    { id: 'cards', name: 'Колода' },
    { id: 'jobs', name: 'Работа' },
    { id: 'business', name: 'Бизнес' },
    { id: 'pc', name: 'Компьютер' },
    { id: 'education', name: 'Учеба' },
    { id: 'property', name: 'Имущество' }
];

const activeTabComponent = computed(() => {
    switch(currentTab.value) {
        case 'bank': return TabBank;
        case 'stock': return TabStock;
        case 'jobs': return TabJobs;
        case 'cards': return TabCards;
        case 'business': return TabBusiness;
        case 'pc': return TabPc;
        case 'education': return TabEducation;
        case 'property': return TabProperty;
        default: return null;
    }
});

const currentEventText = computed(() => {
    // Simply return the last log or specific event state if needed
    // But logic in store handles logging. 
    // Maybe we need a specific "current event" field in store?
    return "Ожидание хода..."; 
});

onMounted(() => {
    game.initGame();
});
</script>

<style>
@import './assets/base.css';
</style>
