<template>
  <div class="tab-content">
      <div class="jobs-listing">
          <h3>{{ $t('main.tabs.jobs') }}</h3>
          <div v-for="job in jobs" :key="job.id" class="job-card">
              <div class="job-header">
                  <span class="job-title">{{ $t(`jobs.${job.id}.name`) }}</span>
                  <span class="job-salary">~{{ game.getSalary(job.base_salary) }}₽/мес</span>
              </div>
              <div class="job-desc">{{ $t(`jobs.${job.id}.desc`) }}</div>

              <div class="job-actions">
                   <button 
                    class="btn-job" 
                    :disabled="game.job && game.job.id === job.id"
                    @click="applyJob(job.id)"
                   >
                    {{ (game.job && game.job.id === job.id) ? $t('common.employed') : $t('common.apply') }}
                   </button>
              </div>
          </div>
      </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../../stores/game';
import { JOBS_DB } from '../../data/jobs';
import { useI18n } from 'vue-i18n';

const game = useGameStore();
const { t } = useI18n();
const jobs = JOBS_DB;

function applyJob(id) {
    // Simplified logic
    const job = jobs.find(j => j.id === id);
    // Check reqs...
    game.job = job;
    game.addLog(`${t('common.employed_msg', { job: t(`jobs.${job.id}.name`) })}`);
}
</script>

<style scoped>
.job-card { border: 1px solid #999; background: white; padding: 8px; margin-bottom: 8px; }
.job-header { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 5px; border-bottom: 1px dashed #ccc; padding-bottom: 2px; }
.job-title { color: #000080; }
.job-salary { color: #006400; }
.job-desc { font-size: 11px; color: #555; margin-bottom: 5px; font-style: italic; }
.btn-job { width: 100%; padding: 4px; font-size: 12px; cursor: pointer; }
.btn-job:disabled { color: #555; cursor: default; }
</style>
