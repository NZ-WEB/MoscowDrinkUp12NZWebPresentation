<script setup>
import { computed, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
import { choices, leaders, url } from '../vote.mjs'

const { $clicks, $page, $slidev } = useSlideContext()
const counts = ref(null)
const failed = ref(false)
const frozen = ref(false)
const total = computed(() => counts.value?.reduce((a, b) => a + b, 0) ?? 0)
const top = computed(() => counts.value ? leaders(counts.value) : [])
const phase = computed(() => $slidev.nav.currentSlideNo === $page.value ? $clicks.value : 0)

watch(phase, (step, _, cleanup) => {
  if (!step) return
  const controller = new AbortController()
  let timer
  cleanup(() => { controller.abort(); clearTimeout(timer) })
  frozen.value = false
  async function refresh() {
    try {
      const response = await fetch('/drinkup-results.json', { cache: 'no-store', signal: controller.signal })
      if (!response.ok) throw Error()
      const data = await response.json()
      if (controller.signal.aborted) return
      counts.value = data
      failed.value = false
      if (step >= 2 && total.value) {
        frozen.value = true
        return
      }
    } catch {
      if (controller.signal.aborted) return
      failed.value = true
    }
    timer = setTimeout(refresh, 3000)
  }
  refresh()
}, { immediate: true })
</script>

<template>
  <div v-if="$clicks > 0" class="poll-screen absolute inset-0">
    <div class="question">Куда мне уйти из фронтенда?</div>
    <div class="body">
      <a v-if="!frozen" :href="url" target="_blank" rel="noopener" @click.stop>
        <img src="/qr-drinkup-vote.svg" alt="Проголосовать в StrawPoll" />
      </a>
      <div v-else class="winner">
        <div>{{ top.length > 1 ? 'Ничья' : 'Победитель' }}</div>
        <strong :class="{many:top.length > 2}">{{ top.join(' · ') }}</strong>
      </div>
      <div class="chart">
        <div v-for="(name, i) in choices" :key="name" :class="{lead:top.includes(name)}">
          <div class="row"><span>{{ name }}</span><b>{{ counts?.[i] ?? '—' }}</b></div>
          <div class="track"><div :style="{width: (total ? counts[i] / total * 100 : 0) + '%'}" /></div>
        </div>
        <div class="status">
          <a v-if="failed" :href="url + '/results'" target="_blank" rel="noopener" @click.stop>Нет обновлений · Открыть StrawPoll ↗</a>
          <span v-else>{{ frozen ? 'Итоги' : !counts ? 'Загрузка…' : total ? '● В прямом эфире' : 'Ждём первый голос' }}</span>
          <span v-if="counts">Голосов: {{ total }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.poll-screen { background:#100c09ed; color:white; padding: 37px 54px; }
.question { text-align:center; font-size:44px; font-weight:750; letter-spacing:-1.3px; }
.body { display:grid; grid-template-columns: 342px 1fr; gap:54px; align-items:center; margin-top:30px; }
.body > a { border:0; }
.body img { width:342px; border-radius:14px; }
.chart { display:grid; gap:14px; font-size:21px; font-weight:600; }
.row,.status { display:flex; justify-content:space-between; align-items:center; }
.track { background:#ffffff24; margin-top:5px; height:9px; border-radius:8px; }
.track div { background:#91bac9; height:100%; border-radius:inherit; transition:width .4s ease; }
.lead,.winner strong { color:#ffca62; }
.lead .track div { background:#ffca62; }
.status { font-size:16px; color:#ddd; margin-top:5px; }
.status span:first-child { color:#8cdabd; }
.winner { text-align:center; font-size:25px; }
.winner strong { display:block; margin-top:12px; font-size:44px; line-height:1.12; }
.winner strong.many { font-size:29px; }
</style>
