<script setup lang="ts">
defineProps<{ variant: string; image?: string }>()
</script>

<template>
  <div class="slidev-layout drinkup" :class="'du-' + variant">
    <div class="du-body" :style="image && variant === 'cinema' ? { backgroundImage: 'url(' + image + ')' } : {}">
      <slot />
      <img v-if="image && variant !== 'cinema'" :src="image" class="du-photo" alt="">
    </div>
    <footer v-if="!['cinema', 'cover', 'video'].includes(variant)" class="du-footer">
      <span>Moscow Drink<em>Up</em></span>
      <span>Part <em>#12</em></span>
      <em>{{ String($page).padStart(2, '0') }} / {{ $nav.total }}</em>
    </footer>
  </div>
</template>

<style src="./drinkup.css"></style>
