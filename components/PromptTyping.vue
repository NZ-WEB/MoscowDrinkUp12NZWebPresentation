<script setup lang="ts">
import { ref } from 'vue'
import { onSlideEnter, onSlideLeave } from '@slidev/client'

const props = withDefaults(defineProps<{
  text?: string
  /** ms per character */
  speed?: number
  /** ms before the first character */
  startDelay?: number
}>(), {
  text: 'Сгенерируй изображение болвана',
  speed: 45,
  startDelay: 450,
})

const typed = ref('')
let timers: ReturnType<typeof setTimeout>[] = []

function stop() {
  timers.forEach(clearTimeout)
  timers = []
}

function run() {
  stop()
  typed.value = ''
  let i = 0
  const typeNext = () => {
    if (i >= props.text.length)
      return
    typed.value += props.text[i++]
    timers.push(setTimeout(typeNext, props.speed))
  }
  timers.push(setTimeout(typeNext, props.startDelay))
}

onSlideEnter(run)
onSlideLeave(stop)
</script>

<template>
  <div class="w-full flex justify-center">
    <div
      class="w-full max-w-3xl rounded-2xl px-8 py-6 text-left"
      style="background: #181818; border: 1px solid var(--accent);"
    >
      <div
        class="mb-3 text-xs uppercase tracking-[0.2em]"
        style="color: var(--accent);"
      >
        prompt
      </div>
      <div
        class="text-2xl leading-snug min-h-[2.4em]"
        style="font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace; color: #fff;"
      >
        {{ typed }}<span class="caret">▌</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.caret {
  color: var(--accent);
  animation: caret-blink 1s steps(2, start) infinite;
}

@keyframes caret-blink {
  50% {
    opacity: 0;
  }
}
</style>
