<template>
  <div class="game-log-sidebar">
    <div v-for="(log, index) in logs" :key="index" class="log-entry">
      > {{ log }}
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game';
import { computed, watch, nextTick, ref } from 'vue';

const game = useGameStore();
const logs = computed(() => game.logs);
// Auto-scroll could be implemented here with a ref to the container
</script>

<style scoped>
.game-log-sidebar {
  width: 250px;
  background: #000;
  color: #0f0;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  padding: 10px;
  overflow-y: auto;
  border: 2px solid #555;
  height: 100%;
  box-sizing: border-box;
}
.log-entry {
  margin-bottom: 5px;
  border-bottom: 1px dashed #004400;
  padding-bottom: 2px;
}
</style>
