<script setup>
import { computed, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
import { choices, leaders, url } from '../vote.mjs'

const { $clicks, $page, $slidev } = useSlideContext()
const embedded = import.meta.env.VITE_STATIC_PAGES === 'true'
const counts = ref(null)
const failed = ref(false)
const frozen = ref(false)
const total = computed(() => counts.value?.reduce((a, b) => a + b, 0) ?? 0)
const top = computed(() => counts.value ? leaders(counts.value) : [])
const phase = computed(() => $slidev.nav.currentSlideNo === $page.value ? $clicks.value : 0)

watch(phase, (step, _, cleanup) => {
  if (!step || embedded) return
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
    <div class="question">Куда уходить из фронтенда?</div>
    <div class="body">
      <a v-if="!frozen" :href="url" target="_blank" rel="noopener" @click.stop>
        <img src="/qr-drinkup-vote.svg" alt="Проголосовать в StrawPoll" />
        Голосуйте
      </a>
      <div v-else class="winner">
        <img v-if="top.length === 1" src="/drinkup/logo.png" alt="" />
        <div>{{ top.length > 1 ? 'Ничья' : 'Победитель' }}</div>
        <strong :class="{many:top.length > 2}">{{ top.join(' · ') }}</strong>
      </div>
      <div v-if="embedded" class="results">
        <iframe :key="phase" :src="url + '/results?embed=1'" title="Результаты голосования" />
        <a :href="url + '/results'" target="_blank" rel="noopener" @click.stop>Открыть результаты в StrawPoll ↗</a>
      </div>
      <div v-else class="chart">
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
.results { background:var(--ink); border-radius:var(--radius); overflow:hidden; text-align:center; font-size:18px }
.results iframe { display:block; width:100%; height:410px; border:0 }
.results a { line-height:36px; color:var(--accent) }
.poll-screen,.body { display:grid; gap:var(--rule); background:var(--paper) }
.poll-screen { grid-template-rows:92px 1fr }
.question,.chart,.body > a,.winner { background:var(--ink); border-radius:var(--radius); padding:0 25px }
.question { font-size:49px; line-height:90px; letter-spacing:-.045em }
.body { grid-template-columns:40% 1fr }
.body > a,.winner { display:flex; flex-direction:column; justify-content:center; align-items:center; gap:18px; font-size:28px; text-align:center; border:0 }
.body a img { width:300px; border-radius:13px; padding:8px; background:white }
.chart { font-weight:400; letter-spacing:-.015em; display:grid; align-content:space-evenly; font-size:24px }
.row b { font-weight:400 }
.row,.status { display:flex; justify-content:space-between; align-items:center }
.track { background:#343434; margin-top:6px; height:10px; border-radius:3px }
.track div { background:var(--paper); height:100%; border-radius:inherit; transition:width .4s ease }
.lead,.winner strong,.status span:first-child { color:var(--accent) }
.lead .track div { background:var(--accent) }
.status { font-size:18px }
.winner img { width:120px; border-radius:50% }
.winner strong { font-size:47px; line-height:1.1 }
.winner strong.many { font-size:28px }
</style>
