"use client";

import { useEffect, useState } from "react";
import {
  IconScale, IconGavel, IconHandshake, IconDocument, IconShield, IconAward,
  IconStar, IconCrown, IconGift, IconBook, IconCalendar, IconSparkle,
  IconUsers, IconPhone, IconMail, IconArrowRight, IconChevronDown, IconCheck,
  IconSearch, IconLocation,
} from "@/components/Icons";

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-milk text-ink-700">
      <Header />
      <main className="container-site py-16 space-y-24">
        <Intro />
        <Section id="colors" eyebrow="01" title="Цветовая палитра" subtitle="«Бордо и золото» — статусная гамма на стыке юридической серьёзности и бьюти-эстетики. Бордовый как экспертность, золото как награда, молочный и бежевый для воздуха и доверия.">
          <Colors />
        </Section>
        <Section id="typography" eyebrow="02" title="Типографика" subtitle="Переключатель A/B в шапке сравнивает два варианта пары шрифтов. A — Playfair Display + Inter (модный бьюти-сегмент). B — Cormorant Garamond + Montserrat (премиум-элегантность, юридическая классика + женственный sans).">
          <Typography />
        </Section>
        <Section id="spacing" eyebrow="03" title="Сетка и отступы" subtitle="Модульная шкала отступов и скруглений на базе 4px. Скругления сдержанные — 4–18px — чтобы сохранить статусность.">
          <Spacing />
        </Section>
        <Section id="shadows" eyebrow="04" title="Тени и глубина" subtitle="Мягкие бордово-тёплые тени. Никакой резкости — чтобы интерфейс оставался элегантным.">
          <Shadows />
        </Section>
        <Section id="buttons" eyebrow="05" title="Кнопки" subtitle="Primary (бордовая) — основной CTA «Записаться на консультацию». Gold — премиум-акции (мероприятия, сертификаты). Secondary и ghost — для вторичных действий.">
          <Buttons />
        </Section>
        <Section id="inputs" eyebrow="06" title="Формы и поля" subtitle="Форма записи на консультацию и обратной связи. Фокус подсвечивается бордовым.">
          <Inputs />
        </Section>
        <Section id="icons" eyebrow="07" title="Иконки" subtitle="Линейный стиль, толщина 1.5px. Юридические (весы, молоток, щит) и бьюти-мотивы (корона, искра).">
          <Icons />
        </Section>
        <Section id="components" eyebrow="08" title="Компоненты UI" subtitle="Базовые блоки, из которых собираются страницы сайта.">
          <Components />
        </Section>
        <Section id="motion" eyebrow="09" title="Принципы анимации" subtitle="Плавно, но не медленно. Всё короче 0.6с, easing — cubic-bezier(0.22, 1, 0.36, 1).">
          <Motion />
        </Section>
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [fontSet, setFontSet] = useState<"a" | "b">("a");
  useEffect(() => {
    document.documentElement.dataset.fontSet = fontSet;
  }, [fontSet]);

  return (
    <header className="border-b border-ink-100/60 bg-milk/90 backdrop-blur sticky top-0 z-50">
      <div className="container-site h-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded bg-burgundy-600 text-ivory font-display text-xl flex items-center justify-center">Е</div>
            <div className="leading-tight">
              <div className="font-display text-base text-burgundy-900">Елена Анатольевна</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-500">Бьюти-юрист</div>
            </div>
          </div>
          <span className="hidden lg:inline text-xs text-ink-300 uppercase tracking-[0.2em] ml-4 pl-4 border-l border-ink-100">Design System</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:inline-flex items-center gap-1 p-1 rounded-full border border-ink-100 bg-ivory/60">
            <button
              onClick={() => setFontSet("a")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${fontSet === "a" ? "bg-burgundy-600 text-ivory" : "text-ink-500 hover:text-burgundy-600"}`}
              title="Playfair Display + Inter"
            >
              A · Модный
            </button>
            <button
              onClick={() => setFontSet("b")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${fontSet === "b" ? "bg-burgundy-600 text-ivory" : "text-ink-500 hover:text-burgundy-600"}`}
              title="Cormorant Garamond + Montserrat"
            >
              B · Премиум
            </button>
          </div>
          <button className="btn-primary btn-sm">Записаться</button>
        </div>
      </div>
    </header>
  );
}

function Intro() {
  return (
    <section className="pt-8">
      <div className="max-w-3xl space-y-6">
        <div className="eyebrow">Design System v1.0 · Апрель 2026</div>
        <h1 className="font-display text-display-xl font-medium text-burgundy-900 text-balance">
          Дизайн-кит<br />
          <span className="italic text-burgundy-600">Бьюти-юрист</span>
        </h1>
        <p className="text-lg text-ink-500 max-w-xl leading-relaxed">
          Единая визуальная система для персонального сайта юриста в эстетической медицине и бьюти-индустрии. Статусный, сдержанный стиль — юридическая серьёзность на стыке с бьюти-эстетикой.
        </p>
        <div className="flex flex-wrap gap-2 pt-4">
          <span className="chip">Next.js 15</span>
          <span className="chip">Tailwind CSS</span>
          <span className="chip">Playfair Display + Inter</span>
          <span className="chip-gold">Burgundy & Gold palette</span>
        </div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, subtitle, children }: { id: string; eyebrow: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="grid md:grid-cols-[260px_1fr] gap-10 mb-10">
        <div>
          <div className="text-xs font-mono text-gold-600">{eyebrow}</div>
          <h2 className="font-display text-display-sm text-burgundy-900 mt-2">{title}</h2>
        </div>
        {subtitle && <p className="text-ink-500 max-w-xl leading-relaxed md:pt-10">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function Colors() {
  const groups = [
    {
      title: "Основные — Бордо",
      colors: [
        { name: "Burgundy 900", role: "Фон тёмных секций", hex: "#2A1518", bg: "bg-burgundy-900", text: "text-ivory" },
        { name: "Burgundy 700", role: "Глубокий акцент", hex: "#5A1D28", bg: "bg-burgundy-700", text: "text-ivory" },
        { name: "Burgundy 600", role: "Главный CTA, заголовки", hex: "#7B1F2E", bg: "bg-burgundy-600", text: "text-ivory" },
        { name: "Burgundy 500", role: "Hover кнопок", hex: "#9B2436", bg: "bg-burgundy-500", text: "text-ivory" },
        { name: "Burgundy 100", role: "Бейджи, фоны", hex: "#F5E4E7", bg: "bg-burgundy-100", text: "text-burgundy-700" },
      ],
    },
    {
      title: "Акцент — Золото (награды, премиум)",
      colors: [
        { name: "Gold 500", role: "Регалии, статистика", hex: "#C9A961", bg: "bg-gold-500", text: "text-burgundy-900" },
        { name: "Gold 600", role: "Hover золотых элементов", hex: "#B8935A", bg: "bg-gold-600", text: "text-ivory" },
        { name: "Gold 100", role: "Фон наградных блоков", hex: "#F5EBD6", bg: "bg-gold-100", text: "text-gold-700" },
      ],
    },
    {
      title: "Нейтральные — Фоны и текст",
      colors: [
        { name: "Ivory", role: "Карточки, формы", hex: "#FFFFFF", bg: "bg-ivory", text: "text-ink-700", border: true },
        { name: "Milk", role: "Основной фон", hex: "#FAF7F2", bg: "bg-milk", text: "text-ink-700", border: true },
        { name: "Beige 100", role: "Чередующиеся секции", hex: "#F3EAD9", bg: "bg-beige-100", text: "text-ink-700", border: true },
        { name: "Beige 200", role: "Разделители", hex: "#EADCC3", bg: "bg-beige-200", text: "text-ink-700", border: true },
        { name: "Ink 700", role: "Основной текст", hex: "#2E2A2B", bg: "bg-ink-700", text: "text-ivory" },
        { name: "Ink 500", role: "Вторичный текст", hex: "#6B6466", bg: "bg-ink-500", text: "text-ivory" },
      ],
    },
  ];
  return (
    <div className="space-y-12">
      {groups.map((g) => (
        <div key={g.title}>
          <div className="text-xs font-mono text-ink-300 uppercase tracking-[0.2em] mb-5">{g.title}</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {g.colors.map((c) => (
              <div key={c.name} className="group">
                <div className={`${c.bg} h-40 rounded-lg ${c.border ? "border border-ink-100" : ""} transition-all duration-500 ease-smooth group-hover:-translate-y-1 group-hover:shadow-elevated flex items-end p-5`}>
                  <div className={c.text}>
                    <div className="font-display text-lg">{c.name}</div>
                    <div className="text-xs opacity-80 mt-1">{c.role}</div>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-3 px-1">
                  <span className="font-mono text-xs text-ink-500">{c.hex}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Typography() {
  return (
    <div className="space-y-8">
      <div className="card p-8 md:p-12 space-y-8">
        <Type label="Display XL · Serif 500" meta="clamp(3rem → 5.5rem)" className="font-display text-display-xl font-medium text-burgundy-900 text-balance">
          Досудебное <span className="italic text-burgundy-600">урегулирование</span>
        </Type>
        <Type label="Display LG · Serif 500" meta="clamp(2.25rem → 4rem)" className="font-display text-display-lg font-medium text-burgundy-900">
          Юрист №1 в эстетической медицине
        </Type>
        <Type label="Display MD · Serif 500" meta="clamp(1.75rem → 2.75rem)" className="font-display text-display-md font-medium text-ink-900">
          Пакеты документов для клиник
        </Type>
        <Type label="Display SM · Serif 500" meta="clamp(1.35rem → 1.85rem)" className="font-display text-display-sm font-medium text-ink-900">
          Почему выбирают меня
        </Type>
      </div>
      <div className="card p-8 md:p-12 space-y-6">
        <Type label="Lead · Sans 400" meta="20px / 1.5" className="text-xl text-ink-700 leading-relaxed max-w-2xl">
          Помогаю клиникам и салонам красоты решать споры с пациентами без суда — быстро, грамотно, без репутационных потерь.
        </Type>
        <Type label="Body MD · Sans 400" meta="16px / 1.6" className="text-base text-ink-700 leading-relaxed max-w-2xl">
          Более 15 лет опыта в юриспруденции, в том числе в банковском секторе. Специализация — эстетическая медицина, организация профессиональных мероприятий и защита прав бизнеса в бьюти-индустрии.
        </Type>
        <Type label="Body SM · Sans 400" meta="14px / 1.55" className="text-sm text-ink-500 leading-relaxed max-w-2xl">
          Консультации очно в Санкт-Петербурге и онлайн по всей России. Первичная встреча — 30 минут бесплатно.
        </Type>
        <Type label="Caption · Sans 600 uppercase" meta="12px / 0.25em tracking" className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">
          Эстетическая медицина · Бьюти-индустрия
        </Type>
        <Type label="Quote · Serif italic" meta="24px / 1.4" className="font-display italic text-2xl text-burgundy-700 leading-snug border-l-2 border-gold-500 pl-6 max-w-2xl">
          Досудебное урегулирование — это не слабость, а зрелость бизнеса.
        </Type>
      </div>
    </div>
  );
}

function Type({ label, meta, className, children }: { label: string; meta: string; className: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-[200px_1fr] gap-6 items-baseline">
      <div className="text-xs font-mono text-ink-300 space-y-1">
        <div>{label}</div>
        <div className="opacity-60">{meta}</div>
      </div>
      <div className={className}>{children}</div>
    </div>
  );
}

function Spacing() {
  const scale = [
    { name: "xs", px: 4, cls: "w-1" },
    { name: "sm", px: 8, cls: "w-2" },
    { name: "md", px: 16, cls: "w-4" },
    { name: "lg", px: 24, cls: "w-6" },
    { name: "xl", px: 40, cls: "w-10" },
    { name: "2xl", px: 64, cls: "w-16" },
    { name: "3xl", px: 96, cls: "w-24" },
  ];
  const radii = [
    { name: "sm", px: 4, cls: "rounded-sm" },
    { name: "base", px: 8, cls: "rounded" },
    { name: "md", px: 12, cls: "rounded-md" },
    { name: "lg", px: 18, cls: "rounded-lg" },
    { name: "xl", px: 24, cls: "rounded-xl" },
    { name: "2xl", px: 32, cls: "rounded-2xl" },
  ];
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="card p-8">
        <div className="text-xs font-mono text-ink-300 mb-6 uppercase tracking-wider">Spacing scale</div>
        <div className="space-y-3">
          {scale.map((s) => (
            <div key={s.name} className="flex items-center gap-4">
              <div className="w-12 text-xs font-mono text-ink-500">{s.name}</div>
              <div className={`${s.cls} h-3 bg-burgundy-600 rounded-sm`} />
              <div className="text-xs font-mono text-ink-300 ml-auto">{s.px}px</div>
            </div>
          ))}
        </div>
      </div>
      <div className="card p-8">
        <div className="text-xs font-mono text-ink-300 mb-6 uppercase tracking-wider">Border radius</div>
        <div className="grid grid-cols-3 gap-4">
          {radii.map((r) => (
            <div key={r.name} className="text-center">
              <div className={`${r.cls} bg-burgundy-600/10 border-2 border-burgundy-600/30 h-20 flex items-center justify-center`}>
                <span className="font-mono text-xs text-burgundy-600">{r.px}</span>
              </div>
              <div className="text-xs font-mono text-ink-500 mt-2">{r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Shadows() {
  const shadows = [
    { name: "soft", cls: "shadow-soft", desc: "Карточки, inputs" },
    { name: "medium", cls: "shadow-medium", desc: "Hover, dropdowns" },
    { name: "elevated", cls: "shadow-elevated", desc: "Модалки, popover" },
    { name: "gold", cls: "shadow-gold", desc: "Hover gold CTA" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {shadows.map((s) => (
        <div key={s.name} className="text-center">
          <div className={`${s.cls} bg-ivory h-32 rounded-lg flex items-center justify-center border border-ink-100`}>
            <span className="font-display text-burgundy-700 text-lg">{s.name}</span>
          </div>
          <div className="text-xs text-ink-500 mt-3">{s.desc}</div>
        </div>
      ))}
    </div>
  );
}

function Buttons() {
  return (
    <div className="space-y-6">
      <div className="card p-8 space-y-6">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Primary · основной CTA</div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-primary btn-sm">Записаться</button>
          <button className="btn-primary">Записаться на консультацию</button>
          <button className="btn-primary btn-lg">Заказать аудит <IconArrowRight className="w-5 h-5" /></button>
          <button className="btn-primary" disabled>Отправка...</button>
        </div>
      </div>
      <div className="card p-8 space-y-6">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Dark · для светлых секций</div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-dark btn-sm">Скачать</button>
          <button className="btn-dark">Заказать документы</button>
          <button className="btn-dark btn-lg">Связаться со мной</button>
        </div>
      </div>
      <div className="card p-8 space-y-6">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Gold · премиум (мероприятия, сертификаты)</div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-gold btn-sm">Билет</button>
          <button className="btn-gold">Купить билет на МЕКСПА</button>
          <button className="btn-gold btn-lg">Оформить сертификат <IconCrown className="w-5 h-5" /></button>
        </div>
      </div>
      <div className="card p-8 space-y-6">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Secondary · второстепенные</div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-secondary btn-sm">Подробнее</button>
          <button className="btn-secondary">Смотреть все услуги</button>
          <button className="btn-secondary btn-lg">Скачать презентацию</button>
        </div>
      </div>
      <div className="card p-8 space-y-6">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Ghost · текстовые</div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn-ghost">Смотреть все →</button>
          <button className="btn-ghost">Читать статью</button>
          <button className="btn-ghost">Свернуть</button>
        </div>
      </div>
    </div>
  );
}

function Inputs() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-8 space-y-5">
        <div className="eyebrow mb-2">Форма консультации</div>
        <Field label="Имя" placeholder="Как к вам обращаться" />
        <Field label="Телефон" placeholder="+7 (___) ___-__-__" />
        <Field label="Email" placeholder="you@example.ru" type="email" />
        <div className="space-y-2">
          <label className="text-sm font-medium text-ink-900">Тип бизнеса</label>
          <select className="input">
            <option>Клиника косметологии</option>
            <option>Салон красоты</option>
            <option>Спа-центр</option>
            <option>Подологический кабинет</option>
            <option>Отель с медицинской частью</option>
            <option>Самозанятый мастер</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-ink-900">Вопрос</label>
          <textarea className="input min-h-[100px]" placeholder="Опишите вашу ситуацию" />
        </div>
        <label className="flex items-start gap-3 text-sm text-ink-500">
          <input type="checkbox" className="mt-1 accent-burgundy-600" defaultChecked />
          <span>Согласна с политикой конфиденциальности</span>
        </label>
        <button className="btn-primary w-full">Записаться на консультацию</button>
      </div>
      <div className="space-y-6">
        <div className="card p-6">
          <div className="text-xs font-mono text-ink-300 mb-4 uppercase tracking-wider">States</div>
          <div className="space-y-3">
            <input className="input" placeholder="Default" />
            <input className="input" defaultValue="Заполнено" />
            <input className="input" style={{ borderColor: "var(--color-burgundy)", boxShadow: "0 0 0 3px rgba(123,31,46,0.18)" }} defaultValue="Focused" readOnly />
            <input className="input border-red-400" defaultValue="Ошибка" />
            <div className="text-xs text-red-500 -mt-1">Укажите корректный номер</div>
            <input className="input" placeholder="Disabled" disabled />
          </div>
        </div>
        <div className="card p-6 bg-burgundy-900 text-ivory border-burgundy-900">
          <div className="eyebrow text-gold-500 mb-3">Быстрая связь</div>
          <h3 className="font-display text-display-sm mb-4 font-medium">Оставьте телефон — перезвоню за 30 минут</h3>
          <div className="flex gap-2">
            <input className="input bg-ivory/10 border-ivory/20 text-ivory placeholder:text-ivory/50" placeholder="+7 (___) ___-__-__" />
            <button className="btn bg-gold-500 text-burgundy-900 px-5 font-semibold hover:bg-gold-600 hover:text-ivory">OK</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-ink-900">{label}</label>
      <input className="input" {...props} />
    </div>
  );
}

function Icons() {
  const icons = [
    { C: IconScale, n: "Scale" },
    { C: IconGavel, n: "Gavel" },
    { C: IconHandshake, n: "Handshake" },
    { C: IconShield, n: "Shield" },
    { C: IconDocument, n: "Document" },
    { C: IconAward, n: "Award" },
    { C: IconCrown, n: "Crown" },
    { C: IconStar, n: "Star" },
    { C: IconGift, n: "Gift" },
    { C: IconSparkle, n: "Sparkle" },
    { C: IconBook, n: "Book" },
    { C: IconCalendar, n: "Calendar" },
    { C: IconUsers, n: "Users" },
    { C: IconLocation, n: "Location" },
    { C: IconSearch, n: "Search" },
    { C: IconPhone, n: "Phone" },
    { C: IconMail, n: "Mail" },
    { C: IconCheck, n: "Check" },
    { C: IconArrowRight, n: "Arrow" },
    { C: IconChevronDown, n: "Chevron" },
  ];
  return (
    <div className="card p-8">
      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4">
        {icons.map(({ C, n }) => (
          <div key={n} className="flex flex-col items-center gap-2 p-4 rounded-md hover:bg-burgundy-100/60 transition-colors group">
            <C className="w-7 h-7 text-burgundy-700 transition-transform group-hover:scale-110" />
            <span className="text-[10px] font-mono text-ink-500">{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Components() {
  return (
    <div className="space-y-10">
      <Subsection label="Feature cards — «Почему выбирают меня»">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { C: IconHandshake, t: "300+ досудебных решений", d: "Споры с пациентами — без суда и репутационных потерь" },
            { C: IconAward, t: "15+ лет практики", d: "Опыт в банковском секторе и эстетической медицине" },
            { C: IconCrown, t: "Госнаграды", d: "Грамоты Госдумы и Совета Федерации, медаль Президента РФ" },
            { C: IconCalendar, t: "50+ мероприятий", d: "Организатор МЕКСПА, конференций по подологии, бьюти-форумов" },
            { C: IconGift, t: "Эксперт по сертификатам", d: "Уникальная экспертиза — разъяснения от Минюста" },
            { C: IconShield, t: "Защита бизнеса", d: "Сопровождение проверок Роспотребнадзора и иных органов" },
          ].map((f, i) => (
            <div key={i} className="card card-hover p-6 space-y-3">
              <div className="w-11 h-11 rounded-md bg-burgundy-100 text-burgundy-700 flex items-center justify-center">
                <f.C className="w-6 h-6" />
              </div>
              <div className="font-display text-lg text-ink-900 mt-2">{f.t}</div>
              <div className="text-sm text-ink-500 leading-relaxed">{f.d}</div>
            </div>
          ))}
        </div>
      </Subsection>

      <Subsection label="Service card — карточка услуги (с выделенной главной)">
        <div className="grid md:grid-cols-3 gap-5">
          <article className="card card-hover group overflow-hidden relative bg-gradient-to-br from-burgundy-900 to-burgundy-700 text-ivory border-burgundy-800">
            <span className="absolute top-5 right-5 text-[10px] font-bold tracking-[0.2em] bg-gold-500 text-burgundy-900 px-2.5 py-1 rounded">ГЛАВНОЕ УТП</span>
            <div className="p-7 space-y-4">
              <div className="w-11 h-11 rounded-md bg-gold-500/20 text-gold-500 flex items-center justify-center">
                <IconHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-ivory mt-2">Досудебное урегулирование</h3>
              <p className="text-sm text-ivory/75 leading-relaxed">Работа с претензиями пациентов, переговоры, медиация. Сохраняем репутацию клиники и избегаем суда.</p>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-gold-500 group-hover:gap-3 transition-all">Узнать больше <IconArrowRight className="w-3.5 h-3.5" /></a>
            </div>
          </article>
          {[
            { C: IconDocument, t: "Пакеты документов", d: "Готовые шаблоны для салонов, клиник, подологов, спа: информированные согласия, договоры, ПДПН." },
            { C: IconShield, t: "Юридический аудит", d: "Проверка документооборота, выявление рисков, подготовка к проверкам Роспотребнадзора." },
          ].map((s, i) => (
            <article key={i} className="card card-hover group p-7 space-y-4">
              <div className="w-11 h-11 rounded-md bg-burgundy-100 text-burgundy-700 flex items-center justify-center">
                <s.C className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-ink-900 mt-2">{s.t}</h3>
              <p className="text-sm text-ink-500 leading-relaxed">{s.d}</p>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-burgundy-600 group-hover:gap-3 transition-all">Узнать больше <IconArrowRight className="w-3.5 h-3.5" /></a>
            </article>
          ))}
        </div>
      </Subsection>

      <Subsection label="Product card — карточка пакета документов">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { t: "Пакет «Салон красоты»", v: "24 документа", p: "от 12 000 ₽", tag: "Бестселлер" },
            { t: "Пакет «Клиника косметологии»", v: "38 документов", p: "от 25 000 ₽", tag: "Максимальный" },
            { t: "Пакет «Подолог»", v: "19 документов", p: "от 9 500 ₽" },
          ].map((p, i) => (
            <article key={i} className="card card-hover group overflow-hidden">
              <div className="relative aspect-[4/3] bg-gradient-to-br from-burgundy-100 via-beige-100 to-gold-100 flex items-center justify-center overflow-hidden">
                <IconDocument className="w-24 h-24 text-burgundy-700/25 transition-transform duration-700 ease-smooth group-hover:scale-110" />
                {p.tag && <span className="absolute top-4 left-4 chip-dark">{p.tag}</span>}
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl text-ink-900">{p.t}</h3>
                  <span className="text-xs text-ink-300 whitespace-nowrap mt-1.5">{p.v}</span>
                </div>
                <div className="text-burgundy-600 font-semibold">{p.p}</div>
                <div className="flex gap-2 pt-2">
                  <button className="btn-primary btn-sm flex-1">Купить</button>
                  <button className="btn-secondary btn-sm">Состав</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Subsection>

      <Subsection label="Stats — анимированные цифры">
        <div className="card p-10 bg-burgundy-900 text-ivory border-burgundy-900 grid grid-cols-2 md:grid-cols-4 gap-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
          {[
            { n: "15+", d: "лет опыта" },
            { n: "300+", d: "досудебных решений" },
            { n: "50+", d: "мероприятий" },
            { n: "3", d: "госнаграды" },
          ].map((s, i) => (
            <div key={i} className="relative">
              <div className="font-display text-display-md text-gold-500 font-medium">{s.n}</div>
              <div className="text-sm text-ivory/70 mt-1 uppercase tracking-wider">{s.d}</div>
            </div>
          ))}
        </div>
      </Subsection>

      <Subsection label="Steps — как я работаю">
        <div className="grid md:grid-cols-5 gap-4">
          {[
            "Первичная консультация",
            "Анализ ситуации и документов",
            "Стратегия и план действий",
            "Переговоры и урегулирование",
            "Результат и протокол",
          ].map((step, i) => (
            <div key={i} className="card p-6 relative">
              <div className="font-display text-4xl text-gold-500/50 font-medium">0{i + 1}</div>
              <div className="mt-3 text-sm font-medium text-ink-900 leading-snug">{step}</div>
            </div>
          ))}
        </div>
      </Subsection>

      <Subsection label="Review card — отзыв клиента">
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { n: "Анна Петрова", c: "Главврач клиники, СПб", t: "Елена Анатольевна закрыла сложную претензию пациента без суда. Сохранили репутацию, сэкономили шестизначную сумму и получили готовый протокол для будущих ситуаций." },
            { n: "Марина Соколова", c: "Директор спа-центра, Москва", t: "Проводили юридический аудит салона — нашли 12 критических рисков до проверки. После устранения прошли Роспотребнадзор без замечаний. Рекомендую без оговорок." },
          ].map((r, i) => (
            <div key={i} className="card p-7 space-y-4">
              <div className="flex gap-1 text-gold-500">
                {Array.from({ length: 5 }).map((_, j) => <IconStar key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-display italic text-ink-700 text-lg leading-relaxed">«{r.t}»</p>
              <div className="pt-4 border-t border-ink-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-burgundy-600 to-gold-500 flex items-center justify-center font-display text-ivory font-medium">{r.n[0]}</div>
                <div>
                  <div className="text-sm font-medium text-ink-900">{r.n}</div>
                  <div className="text-xs text-ink-300">{r.c}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Subsection>

      <Subsection label="FAQ — раскрывающиеся вопросы">
        <FAQ />
      </Subsection>

      <Subsection label="Chips / теги">
        <div className="flex flex-wrap gap-2">
          {["Досудебное урегулирование", "Для клиник", "Для салонов", "Подарочные сертификаты", "Роспотребнадзор", "Медицинское право"].map((c) => (
            <span key={c} className="chip">{c}</span>
          ))}
          <span className="chip-gold"><IconStar className="w-3 h-3 fill-current" /> Горячая тема</span>
          <span className="chip-dark">Эксклюзив</span>
        </div>
      </Subsection>

      <Subsection label="CTA block — финальный блок">
        <div className="card p-10 md:p-16 bg-gradient-to-br from-burgundy-900 to-burgundy-700 text-ivory border-burgundy-800 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gold-500/15 blur-3xl pointer-events-none" />
          <div className="relative max-w-xl space-y-6">
            <div className="eyebrow text-gold-500">Готовы начать?</div>
            <h3 className="font-display text-display-md text-ivory text-balance font-medium">
              Первичная консультация <span className="italic text-gold-500">30 минут бесплатно</span>
            </h3>
            <p className="text-ivory/80 leading-relaxed">Разберём вашу ситуацию, оценим перспективы и предложим план действий. Очно в Санкт-Петербурге или онлайн по всей России.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="btn-gold">Записаться на консультацию</button>
              <button className="btn border border-ivory/30 text-ivory px-6 py-3 hover:bg-ivory/10">
                <IconPhone className="w-4 h-4" /> +7 (812) 000-00-00
              </button>
            </div>
          </div>
        </div>
      </Subsection>

      <Subsection label="Floating CTA — плавающие кнопки мессенджеров">
        <div className="card p-10 relative min-h-[180px] flex items-center justify-center">
          <div className="text-ink-300 text-sm">Превью плавающих кнопок в правом нижнем углу ↘</div>
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="w-12 h-12 rounded-full bg-burgundy-600 text-ivory flex items-center justify-center shadow-elevated hover:scale-110 transition-transform" title="WhatsApp">
              <IconPhone className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-gold-500 text-burgundy-900 flex items-center justify-center shadow-elevated hover:scale-110 transition-transform" title="Telegram">
              <IconMail className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Subsection>
    </div>
  );
}

function Subsection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">{label}</div>
      {children}
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const items = [
    { q: "Что такое досудебное урегулирование и чем оно лучше суда?", a: "Это решение споров через переговоры, медиацию и претензионную работу — без обращения в суд. Быстрее (недели вместо месяцев), дешевле (нет госпошлин и долгих процессов), сохраняет репутацию клиники и отношения с пациентом. Суд в нашей сфере почти всегда проигрыш — даже при выигрыше." },
    { q: "В каких городах вы работаете?", a: "Очные консультации в Санкт-Петербурге. Онлайн-консультации и сопровождение — по всей России. Для выездных проектов (аудиты, сопровождение проверок) рассматриваю Москву, Московскую область и другие регионы по индивидуальному графику." },
    { q: "Что входит в пакет документов для салона?", a: "Информированные добровольные согласия по услугам, договоры с клиентами и сотрудниками, правила внутреннего распорядка, формы ПДПН, медицинская документация, инструкции, приказы. Адаптируем под конкретный перечень услуг — косметология, маникюр, подология, инъекции и т.д." },
    { q: "Как проходит юридический аудит клиники?", a: "Изучаю документооборот, анализирую риски по трём направлениям: медицинский, пациентский, контрольно-надзорный. Готовлю отчёт с приоритетами устранения рисков и даю сопровождение до закрытия замечаний. Обычный срок — 5–10 рабочих дней." },
  ];
  return (
    <div className="card divide-y divide-ink-100">
      {items.map((item, i) => (
        <button key={i} onClick={() => setOpen(open === i ? null : i)} className="w-full text-left p-6 flex items-start gap-4 hover:bg-burgundy-100/40 transition-colors">
          <IconChevronDown className={`w-5 h-5 text-burgundy-600 flex-shrink-0 mt-0.5 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
          <div className="flex-1">
            <div className="font-display text-lg text-ink-900">{item.q}</div>
            <div className={`grid transition-all duration-500 ease-smooth ${open === i ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="text-ink-500 leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function Motion() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-8 space-y-4">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Timing</div>
        <ul className="space-y-2 text-sm text-ink-500">
          <li className="flex justify-between"><span>Micro-interactions (hover)</span><span className="font-mono text-burgundy-600">200ms</span></li>
          <li className="flex justify-between"><span>UI transitions</span><span className="font-mono text-burgundy-600">300ms</span></li>
          <li className="flex justify-between"><span>Content reveals (scroll)</span><span className="font-mono text-burgundy-600">500ms</span></li>
          <li className="flex justify-between"><span>Max duration</span><span className="font-mono text-burgundy-600">600ms</span></li>
        </ul>
      </div>
      <div className="card p-8 space-y-4">
        <div className="text-xs font-mono text-ink-300 uppercase tracking-wider">Easing</div>
        <div className="space-y-2 text-sm text-ink-500">
          <div>Стандартный: <code className="font-mono text-xs text-burgundy-600">cubic-bezier(0.22, 1, 0.36, 1)</code></div>
          <div>Tailwind-токен: <code className="font-mono text-xs text-burgundy-600">ease-smooth</code></div>
        </div>
        <div className="pt-4 flex gap-2">
          <div className="w-16 h-16 rounded-md bg-burgundy-600 transition-all duration-500 ease-smooth hover:w-32 hover:bg-burgundy-500" title="Hover me" />
          <div className="w-16 h-16 rounded-md bg-burgundy-600/60 transition-all duration-500 ease-smooth hover:rounded-full hover:bg-burgundy-700" title="Hover me" />
          <div className="w-16 h-16 rounded-md bg-gold-500 transition-all duration-500 ease-smooth hover:-translate-y-2 hover:shadow-gold" title="Hover me" />
        </div>
        <p className="text-xs text-ink-300 pt-2">Наведите на блоки, чтобы проверить анимацию.</p>
      </div>
      <div className="card p-8 md:col-span-2 bg-burgundy-100/40 border-burgundy-200/60">
        <div className="text-xs font-mono text-burgundy-700 uppercase tracking-wider mb-3">Принцип</div>
        <p className="text-ink-700 leading-relaxed max-w-3xl">
          Анимации должны <strong className="text-burgundy-700">помогать</strong>, а не мешать. Всё, что длится дольше 0.6 секунды и не реагирует на действие пользователя — раздражает. На мобильной версии анимации упрощаются. Контент всегда доступен сразу, даже если анимация не успела загрузиться.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="chip">fade-in на скролле</span>
          <span className="chip">параллакс фото СПб</span>
          <span className="chip">счётчики статистики</span>
          <span className="chip">hover карточек</span>
          <span className="chip">sticky-хедер</span>
          <span className="chip">пульсация CTA</span>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink-100 mt-24 py-10">
      <div className="container-site flex flex-col md:flex-row justify-between gap-4 text-sm text-ink-500">
        <div>© 2026 Елена Анатольевна · Дизайн-кит v1.0</div>
        <div className="flex gap-6">
          <a href="/" className="hover:text-burgundy-600 transition">На главную</a>
          <a href="#colors" className="hover:text-burgundy-600 transition">Наверх</a>
        </div>
      </div>
    </footer>
  );
}
