---
# try also 'default' to start simple
theme: apple-basic
layout: intro
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
background: https://cover.sli.dev
# some information about your slides (markdown enabled)
title: Куда я ухожу из фронтенда
class: text-center
transition: slide-left
comark: true
---

# Куда я ухожу из фронтенда

---
layout: image-right
image: /about.jpg
class: px-10
---

# Кто этот парень?

<v-clicks>

- Колупатель цыферок
- Работяга
- Лидер Фронтенд гильдии

</v-clicks>

---
layout: image
image: /award.jpg
---

---
layout: image-right
image: /guild-pub-wide.jpg
class: px-10
---

# Гильдия?

<div style="margin-top: 2rem; display: flex; align-items: center; gap: 1.2rem;">
  <img src="/qr-guild.png" alt="QR: доклад про гильдии в Магните" style="width: 7.5rem; height: 7.5rem; border-radius: 0.5rem;" />
  <div style="font-size: 0.9rem; color: #68747a; line-height: 1.4; max-width: 11rem;">Доклад про гильдии в Магните</div>
</div>

---
layout: default
class: terminology-slide
---

<h1 style="color: #fff; font-size: 3.2rem;">Терминология</h1>

<div style="display: flex; align-items: center; gap: 2rem; margin-top: 2rem;">
  <div style="font-size: 1.9rem; font-weight: 600; line-height: 1.55; color: #9ca3af;">
    <div v-click="1" style="position: relative; width: fit-content;">AI<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
    <div v-click="2" style="position: relative; width: fit-content;">ИИ<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
    <div v-click="3" style="position: relative; width: fit-content;">Агент<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
    <div v-click="4" style="position: relative; width: fit-content;">Нейросеть<span v-click="5" style="position: absolute; left: 0; right: 0; top: 50%; height: 4px; background: #e63946;"></span></div>
  </div>
  <div v-click="5" style="font-size: 4rem; color: #9ca3af;">→</div>
  <div v-click="5" style="font-size: 2.8rem; font-weight: 800; line-height: 1.15; color: #fff;">Электронный<br />болван</div>
</div>

<style>
.terminology-slide { background: #1c2428; height: 100%; }
</style>

---
layout: center
class: text-center
---

# Как выглядит электронный болван

<PromptTyping text="Сгенерируй изображение болвана" mt-6 />

---
layout: default
---

<div class="absolute inset-0">
  <div class="absolute left-14 top-12 max-w-[34%]">
    <h1 style="margin: 0; color: #5d8392;">Кого-то напоминает?</h1>
  </div>
  <div class="absolute inset-y-0 right-0 w-1/2">
    <img src="/electronic-dummy.jpg" class="h-full w-full object-cover" alt="" />
  </div>
  <div v-click="1" class="absolute inset-y-0 left-0 w-1/2">
    <img src="/me-beer.jpg" class="h-full w-full object-cover" alt="" />
  </div>
</div>

---
layout: default
---

# Что говорит статистика

<div style="font-size: 1rem; margin: 0.2rem 0 1rem;">Открытые вакансии IT-компаний в мире · 29.10.2025 → 28.10.2026</div>

<div style="display: grid; grid-template-columns: 13.5rem 1fr 4.2rem; column-gap: 0.6rem; align-items: center; font-size: 0.9rem; font-weight: 600;">
  <div></div><div style="position: relative; height: 1.2rem; font-size: 0.65rem; font-weight: 400; color: #68747a;"><span style="position:absolute; left: 1.19%;">−50%</span><span style="position:absolute; left: 13.095%; transform:translateX(-50%);">0</span><span style="position:absolute; left: 36.905%; transform:translateX(-50%);">+100%</span><span style="position:absolute; left: 60.714%; transform:translateX(-50%);">+200%</span><span style="position:absolute; left: 84.524%; transform:translateX(-50%);">+300%</span><span style="position:absolute; right: 0;">+365%</span></div><div></div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Forward deployed engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 85.952%; min-width: 2px; height: 0.85rem; background: #5d8392; border-radius: 2px;"></div></div><div>+361%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Инженер по ИБ</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 8.095%; min-width: 2px; height: 0.85rem; background: #5d8392; border-radius: 2px;"></div></div><div>+34%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Platform engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 7.143%; min-width: 2px; height: 0.85rem; background: #5d8392; border-radius: 2px;"></div></div><div>+30%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Embedded engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 5.952%; min-width: 2px; height: 0.85rem; background: #5d8392; border-radius: 2px;"></div></div><div>+25%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Backend engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 13.095%; width: 1.000%; min-width: 2px; height: 0.85rem; background: #5d8392; border-radius: 2px;"></div></div><div>+4,2%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Mobile engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 3.810%; width: 9.286%; min-width: 2px; height: 0.85rem; background: #e05252; border-radius: 2px;"></div></div><div>−39%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">iOS engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 2.143%; width: 10.952%; min-width: 2px; height: 0.85rem; background: #e05252; border-radius: 2px;"></div></div><div>−46%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Android engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 1.905%; width: 11.190%; min-width: 2px; height: 0.85rem; background: #e05252; border-radius: 2px;"></div></div><div>−47%</div>
  <div style="line-height: 1.2; padding: 0.28rem 0;">Frontend engineer</div><div style="height: 1.25rem; position: relative; background: linear-gradient(to right, transparent 13.095%, #aeb9bd 13.095%, #aeb9bd 13.295%, transparent 13.295%);"><div style="position: absolute; top: 0.2rem; left: 0.952%; width: 12.143%; min-width: 2px; height: 0.85rem; background: #e05252; border-radius: 2px;"></div></div><div>−51%</div>
</div>

<div style="position: absolute; bottom: 1.1rem; left: 3.5rem; font-size: 0.68rem; opacity: 0.65;">Источник: <a href="https://www.lennysnewsletter.com/p/state-of-the-tech-job-market-late">Lenny’s Newsletter / TrueUp</a></div>

---
layout: image
image: /death-frontend.jpg
---

<div
  class="qmask absolute inset-y-0 right-0 w-1/2 flex items-center justify-center"
  style="background: #0b0b0c;"
>
  <span style="font-family: Georgia, 'Times New Roman', serif; font-size: 9rem; line-height: 1; color: #fff;">?</span>
</div>

<img
  v-click.fade-in
  src="/death-frontend.jpg"
  class="absolute inset-0 h-full w-full object-cover"
  alt=""
/>

---
layout: image
image: /frontend-death-astra.jpg
---

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2.5rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <div style="color: #fff; font-size: 3.8rem; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-align: center; text-shadow: 0 2px 18px #000;">
    Куда уходить<br />
    <span style="color: #8fb3bf;">из фронтенда?</span>
  </div>
</div>

---
layout: image
image: /it-temka-doors.jpg
---

---
layout: default
---

# Теперь ты Founder

<div style="display: flex; align-items: center; gap: 3rem; margin-top: 2rem;">

  <ul style="font-size: 1.3rem; font-weight: 600; line-height: 1.6; max-width: 38%; margin: 0;">
    <li>Гениальная идея</li>
    <li>Теперь ты босс</li>
    <li>Увольняешься из найма</li>
  </ul>

  <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
    <img src="/founder-meme.png" alt="Мем: теперь ты Founder" style="max-width: 100%; max-height: 24rem; object-fit: contain;" />
  </div>

</div>

---
layout: default
---

# Фиксируем прибыль

<div style="display: flex; align-items: center; gap: 4rem; margin-top: 2rem;">

  <div style="max-width: 44%;">
    <div style="font-size: 0.9rem; color: #7f9298; text-transform: uppercase; letter-spacing: 0.16em; font-weight: 700; margin-bottom: 0.9rem;">Подписки на Claude Code</div>
    <ul style="font-size: 1.6rem; font-weight: 700; line-height: 1.7; margin: 0;">
      <li><span style="color: #e05252;">−$200</span> — сентябрь</li>
      <li><span style="color: #e05252;">−$200</span> — октябрь</li>
      <li><span style="color: #e05252;">−$100</span> — ноябрь</li>
      <li><span style="color: #e05252;">−$20</span> — декабрь</li>
    </ul>
  </div>

  <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
    <img src="/founder-meme-final.jpg" alt="Founder be like: 2019 vs 2026" style="max-width: 100%; max-height: 22rem; object-fit: contain; border-radius: 0.75rem;" />
  </div>

</div>

---
layout: image
image: /it-temka-burnt.jpg
---

---
layout: default
---

# Кто такой FDE

<div style="display: flex; align-items: center; gap: 3rem; margin-top: 2rem;">

  <div style="max-width: 44%;">
    <div style="font-size: 1.5rem; font-weight: 500; line-height: 1.5;">
      FDE — это разработчик, который работает напрямую на стороне заказчика, оптимизируя и автоматизируя процессы при помощи современных технологий.
    </div>
  </div>

  <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
    <img src="/fde-factory.jpg" alt="FDE среди мужиков на заводе" style="max-width: 100%; max-height: 24rem; object-fit: contain; border-radius: 1rem;" />
  </div>

</div>

---
layout: default
---

# Кого-то он мне напоминает

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.5rem; margin-top: 2.5rem; font-size: 1.35rem;">

  <div style="font-size: 2rem; font-weight: 800; color: #5d8392; padding-bottom: 0.7rem; border-bottom: 2px solid rgba(93,131,146,.4);">FDE</div>
  <div style="font-size: 2rem; font-weight: 800; color: #5d8392; padding-bottom: 0.7rem; border-bottom: 2px solid rgba(93,131,146,.4);">Webmaster</div>

  <div v-click="1" style="padding: 1rem 0; border-bottom: 1px solid rgba(93,131,146,.2);">Разрабатывает всю систему целиком</div>
  <div v-click="2" style="padding: 1rem 0; border-bottom: 1px solid rgba(93,131,146,.2);">Разрабатывает всю систему целиком</div>

  <div v-click="3" style="padding: 1rem 0; border-bottom: 1px solid rgba(93,131,146,.2);">Никто не знает, что такое FDE</div>
  <div v-click="4" style="padding: 1rem 0; border-bottom: 1px solid rgba(93,131,146,.2);">В названии есть слово «мастер»</div>

  <div v-click="5" style="padding: 1rem 0;">Никто не воспринимает всерьёз</div>
  <div v-click="6" style="padding: 1rem 0;">В названии есть слово «мастер»</div>

</div>

---
layout: image-right
image: /backend-meme.png
---

<div style="display: flex; height: 100%; flex-direction: column; justify-content: center;">
  <div style="font-size: 4rem; font-weight: 800; line-height: 1.1;">Из фронтенда<br><span style="color: #5d8392;">в бэкенд</span></div>
</div>

---
layout: default
---

# Выбираем стек

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.1rem; margin-top: 2rem;">
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem; font-weight: 700;"><img src="/stack-logos/go.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Go</span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem; font-weight: 700;"><img src="/stack-logos/nodejs.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Node.js</span><span v-click="3" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #e05252; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem; font-weight: 700;"><img src="/stack-logos/java.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Java</span><span v-click="1" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #e05252; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem; font-weight: 700;"><img src="/stack-logos/rust.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>Rust</span><span v-click="4" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #e05252; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem; font-weight: 700;"><img src="/stack-logos/csharp.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>C#</span><span v-click="1" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #e05252; transform: rotate(-8deg);"></span></div>
  <div style="position: relative; display: flex; align-items: center; justify-content: center; height: 8rem; border: 1px solid #b4c6cc; border-radius: 1rem; gap: 0.8rem; font-size: 1.7rem; font-weight: 700;"><img src="/stack-logos/php.svg" alt="" style="width: 3.2rem; height: 3.2rem; object-fit: contain;" /><span>PHP</span><span v-click="2" style="position: absolute; left: 10%; right: 10%; top: 50%; height: 6px; background: #e05252; transform: rotate(-8deg);"></span></div>
</div>

<!--
Java и C#: все перекатились в Go, вакансий стало меньше.
PHP: я уже находился в терапии после PHP.
Node.js: зачёркиваем.
Rust: зачёркиваем, чтобы остался Go.
-->

---
layout: image
image: /go-wolves.png
---

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <h1 style="margin: 0; color: #fff; font-size: 3.3rem; text-shadow: 0 2px 18px #000;">Рынок найма в Go</h1>
</div>

---
layout: image
image: /it-temka-webmaster-wolves.jpg
---

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2.5rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <div style="color: #fff; font-size: 3.8rem; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-align: center; text-shadow: 0 2px 18px #000;">Что же нам делать?</div>
</div>

---
layout: default
---

<img src="/knight-1c.png" alt="Рыцарь 1С на белом коне" style="position: absolute; right: 3.5rem; top: 3.5rem; width: 44%; height: calc(100% - 7rem); object-fit: contain; object-position: top center;" />

# В 1С не всё потеряно

- рынок пустой
- нет технических интервью
- денег навалом
- патриот на связи

---
layout: default
---

<div style="position: absolute; inset: 0; background: url('/1c-code-meme.png') center / cover no-repeat;"></div>
<div style="position: absolute; inset: 0; background: rgba(0, 0, 0, 0.68);"></div>
<h1 style="position: absolute; top: 3rem; left: 3.5rem; margin: 0; color: #fff;">Код на 1С</h1>
<div style="position: relative; margin: 5.5rem auto 0; max-width: 51rem; font-size: 1rem;">

```text {lines:true}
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
```

</div>

<div style="position: absolute; bottom: 1rem; right: 2rem; font-size: 0.6rem; color: #ddd;">Фрагмент: <a href="https://github.com/1C-Company/dt-demo-configuration/blob/master/DemoConfDT/src/SettingsStorages/%D0%A5%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89%D0%B5%D0%92%D0%B0%D1%80%D0%B8%D0%B0%D0%BD%D1%82%D0%BE%D0%B2%D0%9E%D1%82%D1%87%D0%B5%D1%82%D0%BE%D0%B2/ManagerModule.bsl">демоконфигурация 1С</a></div>

---
layout: center
class: text-center
---

<div style="font-size: 6.5rem; font-weight: 800; line-height: 1.05; letter-spacing: -0.02em;">Стать ментором</div>

---
layout: default
---

# Типы менторов

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.4rem; margin-top: 2rem;">

  <div style="display: flex; flex-direction: column; border: 1px solid rgba(93,131,146,.35); border-radius: 1.25rem; padding: 1.6rem 1.5rem;">
    <div style="display: flex; align-items: baseline; gap: 0.8rem;">
      <span style="font-size: 0.8rem; font-weight: 700; color: #5d8392;">01</span>
      <span style="font-size: 1.45rem; font-weight: 700; line-height: 1.1;">Наставник</span>
    </div>
    <ul style="margin: 0.9rem 0 0; font-size: 1.05rem; line-height: 1.6;">
      <li>Повышает экспертизу</li>
      <li>Работает с практикующими инженерами</li>
      <li>Годами и по любви</li>
    </ul>
  </div>

  <div v-click style="display: flex; flex-direction: column; border: 1px solid rgba(93,131,146,.35); border-radius: 1.25rem; padding: 1.6rem 1.5rem;">
    <div style="display: flex; align-items: baseline; gap: 0.8rem;">
      <span style="font-size: 0.8rem; font-weight: 700; color: #5d8392;">02</span>
      <span style="font-size: 1.45rem; font-weight: 700; line-height: 1.1;">IT-аудит-консалтинг</span>
    </div>
    <ul style="margin: 0.9rem 0 0; font-size: 1.05rem; line-height: 1.6;">
      <li>Аудит их бардака</li>
      <li>Рекомендации в PDF</li>
      <li>Деньги за диагноз</li>
    </ul>
  </div>

  <div v-click style="display: flex; flex-direction: column; border: 1px solid rgba(93,131,146,.35); border-radius: 1.25rem; padding: 1.6rem 1.5rem;">
    <div style="display: flex; align-items: baseline; gap: 0.8rem;">
      <span style="font-size: 0.8rem; font-weight: 700; color: #5d8392;">03</span>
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
layout: default
---

# Мой выбор

<div style="display: flex; align-items: center; gap: 4rem; margin-top: 1.5rem;">
  <ul style="font-size: 1.6rem; font-weight: 600; margin: 0;">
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
layout: image
image: /it-temka-all-doors.jpg
---

<div class="absolute inset-x-0 bottom-0 flex justify-center" style="padding: 4rem 2rem 2.5rem; background: linear-gradient(to top, rgba(0,0,0,.9), transparent);">
  <div style="color: #fff; font-size: 3.2rem; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-align: center; text-shadow: 0 2px 18px #000;">Голосование</div>
</div>

---
layout: center
class: text-center
---

<div style="font-size: 4.5rem; font-weight: 800; line-height: 1.05; letter-spacing: -0.02em;">Спасибо<br>за внимание</div>

<div style="margin-top: 2.5rem; display: flex; flex-direction: column; align-items: center; gap: 1rem;">
  <img src="/qr-telegram.png" alt="QR: Telegram-канал" style="width: 10rem; height: 10rem;" />
  <div style="font-size: 0.95rem; color: #68747a;">Телеграм-канал</div>
</div>

