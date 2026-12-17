---
theme: apple-basic
title: Куда я ухожу из фронтенда
transition: slide-left
comark: true
layout: drinkup
variant: cover
---

<DrinkupCover />

---
layout: drinkup
variant: split
image: /about.jpg
---

<div class="du-list">

# Кто этот парень?

<ul>
<li><span v-click>Колупатель цыферок</span></li>
<li><span v-click>Работяга</span></li>
<li><span v-click>Лидер Фронтенд гильдии</span></li>
</ul>
</div>

---
layout: drinkup
variant: cinema
image: /award.jpg
---

---
layout: drinkup
variant: guild
---

<div class="du-list">
<h1>Гильдия<em>?</em></h1>

- Двигаем фронтенд в Магните
- Рейдим боссов-бэкендеров
- Не даём заменить фронтендеров ИИшкой

</div>

<div class="du-media">
  <img src="/guild.jpg" alt="Команда фронтенд-гильдии" class="absolute inset-0 w-full h-full object-cover object-bottom" />
  <img v-click="1" src="/guild-pub-wide.jpg" alt="Пенная гильдия" class="absolute inset-0 w-full h-full object-cover" />
  <div v-click="2" class="absolute inset-0 flex flex-col items-center justify-center bg-black text-center">
    <img src="/qr-guild.png" alt="QR-код доклада о запуске гильдии" class="w-72 h-72 bg-white rounded-xl p-2" />
    <div class="mt-4 text-2xl font-normal leading-tight text-white">Как мы запускали гильдию<br />в Магнит Тех</div>
  </div>
</div>

---
layout: drinkup
variant: terms
---

<h1 style="color: #fff; font-size: 3.2rem;">Ай-яй-терминология</h1>

<div style="display: flex; align-items: center; gap: 2rem; margin-top: 2rem;">
  <div style="font-size: 1.9rem; line-height: 1.55; color: #9ca3af;">
    <div v-click="1" style="position: relative; width: fit-content;">AI<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
    <div v-click="2" style="position: relative; width: fit-content;">ИИ<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
    <div v-click="3" style="position: relative; width: fit-content;">Агент<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
    <div v-click="4" style="position: relative; width: fit-content;">Нейросеть<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
  </div>
  <div v-click="5" style="font-size: 4rem; color: #9ca3af;">→</div>
  <div v-click="5" style="font-size: 2.8rem; font-weight: 800; line-height: 1.15; color: var(--accent);">Электронный<br />болван</div>
</div>

---
layout: drinkup
variant: prompt
---

# Как выглядит электронный болван

<PromptTyping text="Сгенерируй изображение болвана" mt-6 />

---
layout: drinkup
variant: compare
---

<div class="absolute inset-0">
  <div class="absolute left-14 top-12 max-w-[34%]">
    <h1 style="margin: 0; color: var(--accent);">Кого-то напоминает?</h1>
  </div>
  <div class="absolute inset-y-0 right-0 w-1/2">
    <img src="/electronic-dummy.jpg" class="h-full w-full object-cover" alt="" />
  </div>
  <div v-click="1" class="absolute inset-y-0 left-0 w-1/2">
    <img src="/me-beer.jpg" class="h-full w-full object-cover" alt="" />
  </div>
</div>

---
layout: drinkup
variant: chart
---

# Что говорит статистика

<div style="font-size: 1rem; margin: 0.2rem 0 1rem;">Открытые вакансии IT-компаний в мире · 29.10.2025 → 28.10.2026</div>

<div style="display: grid; grid-template-columns: 13.5rem 1fr 4.2rem; column-gap: 0.6rem; align-items: center; font-size: 0.9rem;">
  <div></div><div style="position: relative; height: 1.2rem; font-size: 0.84rem; font-weight: 400; color: var(--muted);"><span style="position:absolute; left: 1.19%;">−50%</span><span style="position:absolute; left: 13.095%; transform:translateX(-50%);">0</span><span style="position:absolute; left: 36.905%; transform:translateX(-50%);">+100%</span><span style="position:absolute; left: 60.714%; transform:translateX(-50%);">+200%</span><span style="position:absolute; left: 84.524%; transform:translateX(-50%);">+300%</span><span style="position:absolute; right: 0;">+365%</span></div><div></div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Forward deployed engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 85.952%; min-width: 2px; height: 0.85rem; background: var(--accent); border-radius: 2px;"></div></div><div>+361%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Инженер по ИБ</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 8.095%; min-width: 2px; height: 0.85rem; background: var(--accent); border-radius: 2px;"></div></div><div>+34%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Platform engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 7.143%; min-width: 2px; height: 0.85rem; background: var(--accent); border-radius: 2px;"></div></div><div>+30%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Embedded engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 5.952%; min-width: 2px; height: 0.85rem; background: var(--accent); border-radius: 2px;"></div></div><div>+25%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Backend engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 1.000%; min-width: 2px; height: 0.85rem; background: var(--accent); border-radius: 2px;"></div></div><div>+4,2%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Mobile engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 3.810%; width: 9.286%; min-width: 2px; height: 0.85rem; background: #ff6056; border-radius: 2px;"></div></div><div>−39%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">iOS engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 2.143%; width: 10.952%; min-width: 2px; height: 0.85rem; background: #ff6056; border-radius: 2px;"></div></div><div>−46%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0;">Android engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 1.905%; width: 11.190%; min-width: 2px; height: 0.85rem; background: #ff6056; border-radius: 2px;"></div></div><div>−47%</div>
  <div style="line-height: 1.2; padding: 0.36rem 0; color: #ff6056; font-weight: 500;">Frontend engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 0.952%; width: 12.143%; min-width: 2px; height: 0.85rem; background: #ff6056; border-radius: 2px;"></div></div><div style="color: #ff6056; font-weight: 500;">−51%</div>
</div>

<div style="position: absolute; bottom: 1.1rem; left: 3.5rem; font-size: 0.68rem; opacity: 0.65;">Источник: <a href="https://www.lennysnewsletter.com/p/state-of-the-tech-job-market-late">Lenny’s Newsletter / TrueUp</a></div>

---
layout: drinkup
variant: cinema
image: /death-frontend.jpg
---

<div
  class="qmask absolute inset-y-0 right-0 w-1/2 flex items-center justify-center"
  style="background: #0b0b0c;"
>
  <span style="font-family: inherit; font-size: 9rem; line-height: 1; color: var(--accent);">?</span>
</div>

<img
  v-click.fade-in
  src="/death-frontend.jpg"
  class="absolute inset-0 h-full w-full object-cover"
  alt=""
/>

---
layout: drinkup
variant: cinema
image: /guild-portrait.png
---

<div class="absolute inset-x-0 bottom-0 flex justify-end" style="padding: 4rem 4rem 1.6rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <div style="color: #fff; font-size: 3.8rem; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-align: center; text-shadow: 0 2px 18px #000;">
    Куда уходить<br />
    <span style="color: var(--accent);">из фронтенда?</span>
  </div>
</div>

---
layout: drinkup
variant: cinema
image: /it-temka-doors.jpg
---

---
layout: drinkup
variant: feature
---

# Теперь ты Founder

<div style="display: flex; align-items: center; gap: 3rem; margin-top: 2rem;">

  <ul style="font-size: 1.55rem; line-height: 1.6; max-width: 38%; margin: 0;">
    <li>Гениальная идея</li>
    <li>Теперь ты босс</li>
    <li>Увольняешься из найма</li>
  </ul>

  <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
    <img src="/founder-meme.png" alt="Мем: теперь ты Founder" style="max-width: 100%; max-height: 24rem; object-fit: contain;" />
  </div>

</div>

---
layout: drinkup
variant: audit
---

# Статистика не врёт

<div style="font-size: 1.16rem; line-height: 1.4; margin-top: 0.8rem;">
  AI-консультант из ABI Analytics проанализировал более 1000 приложений, созданных с помощью ИИ.
</div>

<div style="display: grid; grid-template-columns: 56% 44%; align-items: center; margin-top: 1rem;">
  <div>
    <div style="font-size: 1.85rem; font-weight: 600; margin-bottom: 1rem;">Что с ними через полгода?</div>
    <ul style="font-size: 1.55rem; line-height: 1.75; margin: 0;">
      <li>Закрылись.</li>
      <li>Заброшены разработчиками.</li>
      <li>Были взломаны.</li>
      <li>Приносят меньше $500 в месяц.</li>
    </ul>
  </div>
  <div role="img" aria-label="97% приложений попали хотя бы в одну из четырёх категорий" style="position: relative; width: 18rem; height: 18rem; justify-self: center; display: grid; place-items: center; text-align: center;">
    <svg class="absolute inset-0 w-full h-full" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="90" fill="none" stroke="#393939" stroke-width="18" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--accent)" stroke-width="18" pathLength="100" stroke-dasharray="97 3" transform="rotate(-90 100 100)" />
    </svg>
    <div>
      <div style="font-size: 4.2rem; line-height: 1; font-weight: 800; letter-spacing: -0.05em; color: var(--accent);">97%</div>
      <div style="font-size: 1rem; line-height: 1.3; margin-top: 0.45rem;">хотя бы один<br />пункт из списка</div>
    </div>
  </div>
</div>

<div style="position: absolute; bottom: 1.2rem; left: 3.5rem; font-size: 0.8rem; opacity: 0.75;">
  Источник — <a href="https://provenstartups.com/projects/vibe-coded-app-failure-audit-defensibility-score">The 97% Audit</a> · Частная оценка по данным ProvenStartups
</div>

---
layout: drinkup
variant: feature
---

# Фиксируем прибыль

<div style="display: flex; align-items: center; gap: 4rem; margin-top: 2rem;">

  <div style="max-width: 44%;">
    <div style="font-size: 0.9rem; color: var(--accent); text-transform: uppercase; letter-spacing: 0.16em; font-weight: 700; margin-bottom: 0.9rem;">Подписки на Claude Code</div>
    <ul style="font-size: 1.6rem; line-height: 1.7; margin: 0;">
      <li><span style="color: #ff6056;">−$200</span> — сентябрь</li>
      <li><span style="color: #ff6056;">−$200</span> — октябрь</li>
      <li><span style="color: #ff6056;">−$100</span> — ноябрь</li>
      <li><span style="color: #ff6056;">−$20</span> — декабрь</li>
    </ul>
  </div>

  <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
    <img src="/founder-meme-final.jpg" alt="Founder be like: 2019 vs 2026" style="max-width: 100%; max-height: 22rem; object-fit: contain; border-radius: 0.75rem;" />
  </div>

</div>

---
layout: drinkup
variant: cinema
image: /it-temka-burnt.jpg
---

---
layout: drinkup
variant: feature
---

# Кто такой FDE

<div style="display: flex; align-items: center; gap: 3rem; margin-top: 2rem;">

  <div style="max-width: 44%;">
    <div style="font-size: 1.5rem; line-height: 1.5;">
      FDE — это разработчик, который работает напрямую на стороне заказчика, оптимизируя и автоматизируя процессы при помощи современных технологий.
    </div>
  </div>

  <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
    <img src="/fde-factory.jpg" alt="FDE среди мужиков на заводе" style="max-width: 100%; max-height: 24rem; object-fit: contain; border-radius: 1rem;" />
  </div>

</div>

---
layout: drinkup
variant: table
---

# Кого-то FDE мне напоминает

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.5rem; margin-top: 2.5rem; font-size: 1.35rem;">

  <div style="font-size: 2rem; font-weight: 800; color: var(--accent); padding-bottom: 0.7rem; border-bottom: 2px solid rgba(250,247,240,.4);">FDE</div>
  <div style="font-size: 2rem; font-weight: 800; color: var(--accent); padding-bottom: 0.7rem; border-bottom: 2px solid rgba(250,247,240,.4);">Webmaster</div>

  <div v-click="1" style="padding: 1rem 0; border-bottom: 1px solid rgba(250,247,240,.2);">Разрабатывает всю систему целиком</div>
  <div v-click="2" style="padding: 1rem 0; border-bottom: 1px solid rgba(250,247,240,.2);">Разрабатывает всю систему целиком</div>

  <div v-click="3" style="padding: 1rem 0; border-bottom: 1px solid rgba(250,247,240,.2);">Никто не знает, что такое FDE</div>
  <div v-click="4" style="padding: 1rem 0; border-bottom: 1px solid rgba(250,247,240,.2);">В названии есть слово «мастер»</div>

  <div v-click="5" style="padding: 1rem 0;">Никто не воспринимает всерьёз</div>
  <div v-click="6" style="padding: 1rem 0;">В названии есть слово «мастер»</div>

</div>

---
layout: drinkup
variant: pit
---

<div class="absolute inset-0 flex items-center justify-center gap-12">
  <h1 style="font-size: 4rem; font-weight: 800; line-height: 1.1; margin: 0;">FDE<br /><span style="color: var(--accent);">реальность</span></h1>
  <div class="fde-pit">
    <img src="/fde-pit.png" alt="Вася работает в яме, а команда наблюдает сверху" />
    <span style="left: 14%; bottom: 93%;">Фронтендер</span>
    <span style="left: 38%; bottom: 99%;">Бэкендер</span>
    <span style="left: 56%; bottom: 101%;">QA</span>
    <span style="left: 72%; bottom: 100%;">Аналитик</span>
    <span style="left: 88%; bottom: 94%;">Дизайнер</span>
    <span style="left: 33%; bottom: 39%; font-size: 1.65rem;">Вася</span>
  </div>
</div>

<style>
.fde-pit { position: relative; width: 28rem; margin-top: 2.6rem; }
.fde-pit img { width: 100%; display: block; border-radius: var(--radius); }
.fde-pit span { position: absolute; transform: translateX(-50%); background: white; color: #111; font: 700 1.1rem/1.2 Arial, sans-serif; padding: 0.15rem 0.35rem; border-radius: 0.2rem; box-shadow: 0 2px 5px #0004; }
</style>

---
layout: drinkup
variant: cinema
image: /it-temka-webmaster-wolves.jpg
---

<img src="/it-temka-after-fde.png" alt="Закрытая дверь со знаком вопроса" class="absolute inset-0 w-full h-full object-cover" style="mask-image: linear-gradient(to right, transparent 17%, black 18.2%, black 29.7%, transparent 31%), linear-gradient(transparent 19%, black 21%, black 67%, transparent 73%); mask-composite: intersect;" />

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2.5rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <div style="color: #fff; font-size: 3.8rem; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-align: center; text-shadow: 0 2px 18px #000;">Что же нам делать?</div>
</div>

---
layout: drinkup
variant: split
image: /backend-meme.png
---

<div style="display: flex; height: 100%; flex-direction: column; justify-content: center;">
  <div style="font-size: 3.7rem; font-weight: 800; line-height: 1.1;">Из фронтенда<br><span style="color: var(--accent);">в бэкенд</span></div>
</div>

---
layout: drinkup
variant: stack
---

# Выбираем стек

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.1rem; margin-top: 2rem;">
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem;"><img src="/stack-logos/go.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Go</span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem;"><img src="/stack-logos/nodejs.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Node.js</span><span v-click="3" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #ff6056; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem;"><img src="/stack-logos/java.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Java</span><span v-click="1" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #ff6056; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem;"><img src="/stack-logos/rust.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Rust</span><span v-click="4" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #ff6056; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem;"><img src="/stack-logos/csharp.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>C#</span><span v-click="1" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #ff6056; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem;"><img src="/stack-logos/php.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>PHP</span><span v-click="2" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #ff6056; transform: rotate(-8deg);"></span></div>
</div>

<!--
Java и C#: все перекатились в Go, вакансий стало меньше.
PHP: я уже находился в терапии после PHP.
Node.js: зачёркиваем.
Rust: зачёркиваем, чтобы остался Go.
-->

---
layout: drinkup
variant: cinema
image: /go-wolves.png
---

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <h1 style="margin: 0; color: #fff; font-size: 3.3rem; text-shadow: 0 2px 18px #000;">Рынок найма в Go</h1>
</div>

---
layout: drinkup
variant: cinema
image: /it-temka-webmaster-wolves.jpg
---

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2.5rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <div style="color: #fff; font-size: 3.8rem; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-align: center; text-shadow: 0 2px 18px #000;">Что же нам делать?</div>
</div>

---
layout: drinkup
variant: knight
---

<img src="/knight-1c.png" alt="Рыцарь 1С на белом коне" style="position: absolute; right: 3.5rem; top: 3.5rem; width: 44%; height: calc(100% - 7rem); object-fit: contain; object-position: top center;" />

# В 1С не всё потеряно

- рынок пустой
- нет технических интервью
- денег навалом
- патриот на связи

---
layout: drinkup
variant: video
---

<SlidevVideo autoplay muted loop playsinline autoreset="slide" class="absolute inset-0 w-full h-full object-cover pointer-events-none">
  <source src="/1c-faceswap.mp4" type="video/mp4" />
</SlidevVideo>
<div style="position:absolute; inset:0; background:linear-gradient(#0006, transparent 30%, #0004);"></div>
<h1 style="position: absolute; top: 2rem; left: 3.5rem; margin: 0; color: #fff;">Код на 1С</h1>
<div class="bsl-example" style="position: absolute; top: 6rem; left: 3.5rem; right: 3.5rem;">

```bsl {lines:true}
Запрос.Параметры.Вставить("КлючОбъекта", КлючОбъекта);
Запрос.Параметры.Вставить("Код", КлючНастроек);
РезультатЗапроса = Запрос.Выполнить();

Если НЕ РезультатЗапроса.Пустой() Тогда
    Выборка = РезультатЗапроса.Выбрать();
    Выборка.Следующий();
    Настройка = Выборка.ВариантОтчета.Получить();

    Если ОписаниеНастройки <> Неопределено Тогда
        ОписаниеНастройки.Представление = Выборка.Наименование;
    КонецЕсли;
КонецЕсли;

Если Расположение = "Moscow Drink Up" Тогда
    ВыпитьПиво();
КонецЕсли;
```

</div>

<div style="position: absolute; bottom: 1rem; right: 5rem; font-size: 0.7rem; color: #ddd;">За основу взята <a href="https://github.com/1C-Company/dt-demo-configuration/blob/master/DemoConfDT/src/SettingsStorages/%D0%A5%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89%D0%B5%D0%92%D0%B0%D1%80%D0%B8%D0%B0%D0%BD%D1%82%D0%BE%D0%B2%D0%9E%D1%82%D1%87%D0%B5%D1%82%D0%BE%D0%B2/ManagerModule.bsl">демоконфигурация 1С</a></div>

<style>
.bsl-example pre.slidev-code {
  background: rgba(12, 16, 22, .66) !important;
  padding: 0.75rem 1rem !important;
  font-size: 0.86rem !important;
  line-height: 1.38 !important;
}
.bsl-example pre span { color: var(--shiki-dark, inherit); }
</style>

---
layout: drinkup
variant: cinema
image: /it-temka-after-1c.png
---

---
layout: drinkup
variant: section
---

<div class="du-sticker"></div>
<div class="du-sticker"></div>
<div class="du-cut long">Стать <em>ментором</em></div>

---
layout: drinkup
variant: mentors
---

# Типы менторов

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.4rem; margin-top: 2rem;">

  <div style="display: flex; flex-direction: column; border: 1px solid rgba(250,247,240,.35); border-radius: 1.25rem; padding: 1.6rem 1.5rem;">
    <div style="display: flex; align-items: baseline; gap: 0.8rem;">
      <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent);">01</span>
      <span style="font-size: 1.45rem; font-weight: 700; line-height: 1.1;">Наставник</span>
    </div>
    <ul style="margin: 0.9rem 0 0; font-size: 1.05rem; line-height: 1.6;">
      <li>Повышает экспертизу</li>
      <li>Работает с практикующими инженерами</li>
      <li>Годами и по любви</li>
    </ul>
  </div>

  <div v-click style="display: flex; flex-direction: column; border: 1px solid rgba(250,247,240,.35); border-radius: 1.25rem; padding: 1.6rem 1.5rem;">
    <div style="display: flex; align-items: baseline; gap: 0.8rem;">
      <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent);">02</span>
      <span style="font-size: 1.45rem; font-weight: 700; line-height: 1.1;">IT-аудит-консалтинг</span>
    </div>
    <ul style="margin: 0.9rem 0 0; font-size: 1.05rem; line-height: 1.6;">
      <li>Аудит их бардака</li>
      <li>Рекомендации в PDF</li>
      <li>Деньги за диагноз</li>
    </ul>
  </div>

  <div v-click style="display: flex; flex-direction: column; border: 1px solid rgba(250,247,240,.35); border-radius: 1.25rem; padding: 1.6rem 1.5rem;">
    <div style="display: flex; align-items: baseline; gap: 0.8rem;">
      <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent);">03</span>
      <span style="font-size: 1.45rem; font-weight: 700; line-height: 1.1;">Вкатыватель</span>
    </div>
    <ul style="margin: 0.9rem 0 0; font-size: 1.05rem; line-height: 1.6;">
      <li>Вкатывает с нуля за один месяц</li>
      <li>Придумывает легенду</li>
      <li>Заполняет резюме</li>
    </ul>
  </div>

</div>

---
layout: drinkup
variant: feature
---

# Мой выбор

<div style="display: flex; align-items: center; gap: 4rem; margin-top: 1.5rem;">
  <ul style="font-size: 1.6rem; margin: 0;">
    <li>Вкатывать за месяц</li>
    <li>Похуй на хард скилы</li>
    <li>Накрутить отзывы</li>
    <li>Деньги вперёд</li>
  </ul>
  <div style="position: relative; width: 22rem; height: 22rem; flex-shrink: 0; background: #fff;">
    <img src="/shovel-meme.png" alt="Мем с двумя реакциями Дрейка" style="width: 100%; height: 100%; object-fit: fill;" />
    <div style="position: absolute; left: 52%; right: 2%; top: 0; height: 50%; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 1.25rem; line-height: 1.15; font-weight: 800; color: #111;">Вкатываться<br />в IT</div>
    <div style="position: absolute; left: 52%; right: 2%; top: 50%; height: 50%; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 1.25rem; line-height: 1.15; font-weight: 800; color: #111;">Вкатывать<br />в IT</div>
  </div>
</div>

---
layout: drinkup
variant: cinema
image: /it-temka-after-mentoring.png
---

---
layout: drinkup
variant: section
---

<div class="du-sticker"></div>
<div class="du-sticker"></div>
<div class="du-cut">Выйти из <em>IT</em></div>

---
layout: drinkup
variant: threads
---

<div class="threads-collage absolute inset-0 overflow-hidden">
  <img src="/threads/post-1.png" alt="А как выйти из IT?" style="left: 3%; top: 9%; width: 46%; transform: rotate(-6deg);" />
  <img v-click="1" src="/threads/post-2.png" alt="Я уже год думаю, как выйти из IT" style="right: 4%; top: 8%; width: 44%; transform: rotate(5deg);" />
  <img v-click="3" src="/threads/post-4.png" alt="Я не настоящий таксист" style="left: 3%; bottom: 6%; width: 44%; transform: rotate(4deg);" />
  <img v-click="4" src="/threads/post-5.png" alt="Пост про курьеров из IT" style="right: 3%; bottom: 7%; width: 47%; transform: rotate(-5deg);" />
  <img v-click="2" src="/threads/post-3.png" alt="Куда уходят из ИТ? Экс-айтишники, рассказывайте" style="left: 22%; top: 30%; width: 55%; transform: rotate(-2deg);" />
</div>

<style>
.threads-collage { background: var(--gradient); }
.threads-collage img {
  position: absolute;
  border-radius: .75rem;
  padding: .4rem 0;
  background: #101010;
  box-shadow: 0 .55rem 1.5rem #0007, 0 0 0 2px var(--paper);
}
</style>

---
layout: drinkup
variant: ranking
clicks: 5
---

<h1>Топ-5 профессий для побега из <em>IT</em></h1>

<ExitRanking />

---
layout: drinkup
variant: tasting
---

<h1>Дегустируем <em>пиво</em></h1>

<div class="du-finale">
  <blockquote>Иногда нужно зайти в&nbsp;неправильные двери, прежде чем откроешь <em>ту самую.</em></blockquote>
  <div class="du-meme"><img src="/doors-meme.png" alt="Мужчина в чёрной водолазке за столом" /></div>
</div>

---
layout: drinkup
variant: thanks
---

<div style="font-size: 4.5rem; font-weight: 800; line-height: 1.05; letter-spacing: -0.02em;">Спасибо<br>за <em>внимание</em></div>

<div class="du-channel">
  <img class="du-avatar" src="/drinkup/telegram.jpg" alt="Ну теперь заживём" />
  <img class="du-qr" src="/qr-telegram.png" alt="QR: Telegram-канал" />
  <div>Телеграм-канал</div>
</div>
