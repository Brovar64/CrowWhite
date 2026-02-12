<template>
  <div class="tab-content">
      <table class="stock-table">
          <thead><tr><th>Актив</th><th>Цена</th><th>Твой</th></tr></thead>
          <tbody>
              <tr v-for="stock in game.stocks" :key="stock.id">
                  <td>{{ stock.name }}</td>
                  <td>{{ stock.price }}</td>
                  <td>{{ stock.owned }}</td>
              </tr>
          </tbody>
      </table>
      <div class="stock-controls">
          <p>Торговля пока не реализована в Vue версии (пример)</p>
      </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../../stores/game';
const game = useGameStore();
</script>

<style scoped>
.stock-table { width: 100%; border-collapse: collapse; background: #fff; margin-bottom: 10px; }
.stock-table th, .stock-table td { border: 1px solid #999; padding: 5px; text-align: center; font-size: 12px; }
.stock-table th { background: #ddd; }
</style>
