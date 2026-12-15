<template>
  <div class="du-poster">
    <div class="identity">
      <div class="du-sticker" />
      <div>Moscow<br>Drink<em>Up</em></div>
    </div>
    <div class="part">Part <em>#12</em></div>
    <div class="talk">Куда я ухожу<br>из <em>фронтенда</em></div>
    <div class="portrait" role="img" aria-label="Евгений Федосеев" />
    <div class="speaker">Евгений Федосеев</div>
    <div class="role">Frontend Guild Lead, Magnit Tech</div>
    <div class="date">17 декабря 2026 <em>19:00</em></div>
  </div>
</template>

<style scoped>
.du-poster {
  display:grid;
  grid-template-columns: 573px 1fr;
  grid-template-rows: 183px 52px 1fr 66px 56px;
  height:100%;
  gap:var(--rule);
  background:var(--paper);
}
.du-poster > div {
  background:var(--ink);
  border-radius:var(--radius);
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 24px;
}
.du-poster .identity { font-size:64px; letter-spacing:-.05em; line-height:.94; padding:0 31px 0 12px }
.part { font-size:28px }
.du-poster .talk { grid-row:3/5; display:block; padding:34px 0 0 21px; font-size:78px; line-height:1; letter-spacing:-.043em }
.du-poster .portrait { grid-area:1/2/4/3; background:url('/drinkup/promo.jpg') -322px -5px / 725px auto }
.speaker { font-size:34px }
.role,.date { font-size:24px }
.role { color:var(--muted) }
</style>
