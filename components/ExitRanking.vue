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
.ranking { display:grid; gap:var(--rule); margin-top:var(--rule); height:calc(100% - 95px); background:var(--paper); grid-template-rows:repeat(5,1fr) }
.job { position:relative; background:var(--ink); border-radius:var(--radius); overflow:hidden }
.winner { background:#301e08 }
.place,.cover { display:grid; place-items:center; position:absolute; inset:0; color:var(--accent); font-size:34px }
.place { font-weight:500; width:76px; border-right:var(--rule) solid var(--paper) }
.cover { left:76px; background:repeating-linear-gradient(-55deg,#ffffff08 0 2px,transparent 2px 15px); font-weight:700 }
.winner .place,.winner .cover { color:var(--ink); background:var(--gradient) }
.answer { position:absolute; inset:0 24px 0 98px; display:flex; align-items:center; justify-content:space-between; font-size:30px }
.answer strong { font-weight:400; font-variant-numeric:tabular-nums }
.answer small { font-size:21px; color:var(--muted) }
.answer b { color:var(--accent); font-weight:900 }
</style>
