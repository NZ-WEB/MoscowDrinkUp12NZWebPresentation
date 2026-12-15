<!-- Предыдущий блок бинго, сохранён для дальнейшей работы. -->

---
layout: default
routeAlias: game
---

# Бинго фронтендера

<div class="grid grid-cols-3 gap-5 mt-8">

<div
  class="cursor-pointer rounded-2xl border flex flex-col justify-center gap-3 transition hover:bg-gray-400/5"
  style="border-color: rgba(93,131,146,.4); min-height: 165px; padding: 1.3rem 1.4rem;"
  @click.stop="$slidev.nav.go('1c-in')"
>
  <div class="text-sm opacity-35">01</div>
  <div style="font-size: 1.45rem; font-weight: 600; line-height: 1.2;">Перекат в 1С</div>
</div>

<div
  class="cursor-pointer rounded-2xl border flex flex-col justify-center gap-3 transition hover:bg-gray-400/5"
  style="border-color: rgba(93,131,146,.4); min-height: 165px; padding: 1.3rem 1.4rem;"
  @click.stop="$slidev.nav.go('1c-teach')"
>
  <div class="text-sm opacity-35">02</div>
  <div style="font-size: 1.45rem; font-weight: 600; line-height: 1.2;">Менторинг вкатунов</div>
</div>

<div
  class="cursor-pointer rounded-2xl border flex flex-col justify-center gap-3 transition hover:bg-gray-400/5"
  style="border-color: rgba(93,131,146,.4); min-height: 165px; padding: 1.3rem 1.4rem;"
  @click.stop="$slidev.nav.go('soldier')"
>
  <div class="text-sm opacity-35">03</div>
  <div style="font-size: 1.45rem; font-weight: 600; line-height: 1.2;">Универсальный солдат</div>
</div>

<div
  class="rounded-2xl border flex flex-col justify-center gap-3 opacity-40 select-none"
  style="border-color: rgba(93,131,146,.25); min-height: 165px; padding: 1.3rem 1.4rem;"
>
  <div class="text-sm opacity-35">04</div>
  <div style="font-size: 1.45rem; font-weight: 600; line-height: 1.2;">Своя IT темка</div>
</div>

<div
  class="rounded-2xl border flex flex-col justify-center gap-3 opacity-40 select-none"
  style="border-color: rgba(93,131,146,.25); min-height: 165px; padding: 1.3rem 1.4rem;"
>
  <div class="text-sm opacity-35">05</div>
  <div style="font-size: 1.45rem; font-weight: 600; line-height: 1.2;">Открыть ферму</div>
</div>

<div
  class="rounded-2xl border flex flex-col justify-center gap-3 opacity-40 select-none"
  style="border-color: rgba(93,131,146,.25); min-height: 165px; padding: 1.3rem 1.4rem;"
>
  <div class="text-sm opacity-35">06</div>
  <div style="font-size: 1.45rem; font-weight: 600; line-height: 1.2;">Стать таксистом</div>
</div>

</div>

<div class="absolute text-xs opacity-35" style="left: 3.5rem; bottom: 1.5rem;">живые клетки кликаются — туда и пойдём</div>
---
layout: default
routeAlias: 1c-in
---

# Перекат в 1С

- 1С — последний рубеж: волки-вкатуны её так и не взяли
- свитч выглядит просто: курс, сертификат, «платформа 8.3» в резюме
- джуна в 1С ждут, обнимут и посадят писать отчёты
- минус: объяснять, что такое git, людям, которые уверены, что это склад

<div style="position: absolute; left: 3.5rem; bottom: 1.75rem; cursor: pointer;" class="text-sm opacity-40 hover:opacity-80" @click.stop="$slidev.nav.go('game')">
  ← назад к бинго
</div>

---
layout: default
routeAlias: 1c-teach
---

# Менторинг вкатунов

- волки-вкатуны не вкатываются сами — они вкатывают других
- схема: курс → сертификат → человек в 1С, ты в доле
- пирамида: каждый вкатившийся вкатывает двоих
- ментор — это тот, кто берёт деньги за то, что ты ему жалуешься

<div style="position: absolute; left: 3.5rem; bottom: 1.75rem; cursor: pointer;" class="text-sm opacity-40 hover:opacity-80" @click.stop="$slidev.nav.go('game')">
  ← назад к бинго
</div>

---
layout: default
routeAlias: soldier
---

# Универсальный солдат

- forward deployed engineer: сидишь у Кабан Кабаныча под боком
- и фронт, и бэк, и поддержка, и «а можно ещё презентацию к пятнице»
- общаешься с людьми без компетенций и без такта
- главный спор: я могу то же самое

<div style="position: absolute; left: 3.5rem; bottom: 1.75rem; cursor: pointer;" class="text-sm opacity-40 hover:opacity-80" @click.stop="$slidev.nav.go('game')">
  ← назад к бинго
</div>
