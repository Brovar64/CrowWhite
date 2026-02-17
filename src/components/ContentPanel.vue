<template>
  <fieldset class="content-panel">
    <legend id="tab-legend">{{ currentTabName }}</legend>
    <div class="tab-content active">
      <slot></slot>
    </div>
  </fieldset>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(['currentTab']);

const currentTabName = computed(() => {
  const map = {
    'bank': 'Финансы',
    'entertainment': 'Развлечения',
    'stock': 'Биржа',
    'cards': 'Колода',
    'jobs': 'Рынок труда',
    'business': 'Коммерция',
    'pc': 'Сборка ПК',
    'education': 'Образование',
    'property': 'Имущество'
  };
  return map[props.currentTab] || 'Инфо';
});
</script>

<style scoped>
.content-panel {
  flex: 1;
  border: 2px solid #555;
  padding: 10px;
  background: #f0f0f0;
  min-height: 0; /* Changed from 300px to 0 to allow shrinking */
  box-shadow: 3px 3px 0 rgba(0,0,0,0.2);
  position: relative;
  overflow: auto;
  box-sizing: border-box;
}
</style>
