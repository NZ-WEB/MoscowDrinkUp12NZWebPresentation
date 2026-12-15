<script setup>
const jobs = [
  { title: 'Муж / жена на час', salary: 'от 100 тыс. ₽' },
  { title: 'Курьер (легально)', salary: '≈ 118 тыс. ₽' },
  { title: 'Таксист', note: 'если работать 24 часа', salary: 'до 300 тыс. ₽' },
  { title: 'Фермер', salary: '170–200 тыс. ₽' },
  { title: 'Дегустатор', highlight: 'пива', salary: 'до 200 тыс. ₽' },
]
</script>

<template>
  <div class="ranking">
    <div v-for="(job, i) in jobs" :key="job.title" class="job" :class="{ winner: i === jobs.length - 1 }">
      <strong class="place">{{ jobs.length - i }}</strong>
      <div v-click="i + 1" class="answer">
        <span>{{ job.title }}<b v-if="job.highlight">&nbsp;{{ job.highlight }}</b><small v-if="job.note"> ({{ job.note }})</small></span>
        <strong>{{ job.salary }}</strong>
      </div>
      <div v-click.hide="i + 1" class="cover">?</div>
    </div>
  </div>
</template>

<style scoped>
.ranking { display: grid; gap: 10px; margin-top: 24px; }
.job { --accent: #a1cad6; position: relative; height: 73px; color: #fff; background: #1c292e; border: 1px solid #40565e; border-radius: 12px; overflow: hidden; }
.winner { --accent: #ffce6a; border-color: #977437; background: #322919; }
.place, .cover { display: grid; place-items: center; position: absolute; inset: 0; color: var(--accent); font-size: 32px; font-weight: 800; }
.place { width: 68px; border-right: 1px solid #ffffff24; background: #ffffff06; }
.cover { pointer-events: none; background: repeating-linear-gradient(-55deg, transparent 0 10px, #ffffff04 10px 12px); }
.answer { position: absolute; inset: 0 24px 0 92px; display: flex; align-items: center; justify-content: space-between; font-size: 26px; font-weight: 600; }
.answer strong { color: var(--accent); font-variant-numeric: tabular-nums; }
.answer small { font-size: 18px; font-weight: 400; color: #c9d6da; }
.answer b { color: #ffb625; font-weight: 900; }
</style>
