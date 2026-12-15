<template>
  <div class="slide-page-number">{{ $nav.currentPage }}</div>
</template>

<style>
.slide-page-number {
  position: absolute;
  right: 1.2rem;
  bottom: 0.9rem;
  z-index: 50;
  font-size: 0.8rem;
  font-weight: 700;
  font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace;
  line-height: 1.4;
  color: #fff;
  background: rgba(28, 36, 40, 0.72);
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  pointer-events: none;
}
</style>
