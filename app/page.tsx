import Image from "next/image";
import { ServicesSection } from "@/components/ServiceModal";
import { ContactForm } from "@/components/ContactForm";
import { EventsCarousel } from "@/components/EventsCarousel";
import { FAQ } from "@/components/FAQ";
import {
  IconPhone, IconMail, IconArrowRight, IconScale,
  IconGavel, IconDocument, IconUsers, IconCalendar,
} from "@/components/Icons";

/* ─── NAV ─────────────────────────────────────────────────────────── */
function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-burgundy-900/95 backdrop-blur-md border-b border-white/10">
      <div className="container-site flex items-center justify-between h-16">
        <div className="font-display text-ivory text-lg font-medium tracking-tight">
          Е. А. Криворучко
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
          <a href="#about" className="hover:text-white transition-colors">О себе</a>
          <a href="#services" className="hover:text-white transition-colors">Услуги</a>
          <a href="#events" className="hover:text-white transition-colors">Мероприятия</a>
          <a href="#contact" className="hover:text-white transition-colors">Контакты</a>
        </nav>
        <a href="#contact" className="btn-gold btn-sm">
          Консультация
        </a>
      </div>
    </header>
  );
}

/* ─── HERO ─────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen bg-burgundy-900 overflow-hidden pt-16">
      {/* Градиент — светлее сверху-справа, темнее снизу-слева */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(160deg, #7B1F2E 0%, #2A1518 45%, #110508 100%)" }}
      />

      {/* Декоративные кольца за Еленой — заметные */}
      <div className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-[50%] pointer-events-none">
        {[280, 460, 640, 820].map((size) => (
          <div
            key={size}
            className="absolute rounded-full border border-white/[0.18]"
            style={{ width: size, height: size, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
          />
        ))}
      </div>

      {/* Золотой блик — заметный */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 55% at 74% 42%, rgba(201,169,97,0.18) 0%, transparent 60%)" }}
      />

      {/* Градиент снизу — чёткий и глубокий */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 to-transparent pointer-events-none" />

      <div className="container-site relative">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] min-h-[calc(100vh-4rem)]">

          {/* Left — текст */}
          <div className="flex flex-col justify-center space-y-7 py-16 lg:py-24 pr-4">
            <div className="eyebrow text-gold-500">
              Юрист для бьюти-индустрии и эстетической медицины
            </div>
            <h1 className="font-display text-display-lg font-medium text-white leading-tight">
              <span className="block">Защита бизнеса —</span>
              <span className="italic text-gold-400">без суда и потерь</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Досудебное урегулирование споров, правовая поддержка и документация
              для клиник эстетической медицины, СПА-отелей и салонов красоты.
              Санкт-Петербург, работаю по всей России.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#contact" className="btn-gold btn-lg">
                Получить консультацию <IconArrowRight className="w-5 h-5" />
              </a>
              <a href="tel:+79112171100"
                className="btn border border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg rounded flex items-center gap-2">
                <IconPhone className="w-5 h-5" /> +7 911 217 11-00
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://t.me/elenakrivoruchkolawyer" target="_blank" rel="noopener" className="chip-dark">Telegram</a>
              <a href="https://vk.ru/elena_a.krivoruchko" target="_blank" rel="noopener" className="chip-dark">ВКонтакте</a>
              <a href="mailto:kearf@yandex.ru" className="chip-dark">kearf@yandex.ru</a>
            </div>
          </div>

          {/* Right — пустая колонка для сохранения отступа текста */}
          <div className="hidden lg:block" />
        </div>

      </div>

      {/* Елена — позиционирование от секции (полная ширина экрана), ноги утоплены */}
      <div className="hidden lg:block absolute top-8 w-[72%]" style={{ right: "-5%", bottom: "-50%" }}>
        <Image
          src="/photos/elena-standing.png"
          alt="Елена Анатольевна Криворучко"
          fill
          quality={95}
          className="object-contain object-bottom"
          priority
        />
      </div>

      {/* Плашка — имя и регалии Елены */}
      <div className="hidden lg:block absolute bottom-10 right-10 z-10">
        <div className="bg-burgundy-900/60 backdrop-blur-md border border-white/10 rounded-xl px-5 py-4 text-right">
          <div className="chip-gold mb-2 justify-end">Эксперт</div>
          <div className="font-display text-white text-base font-medium leading-snug">
            Елена Анатольевна Криворучко
          </div>
          <div className="text-white/55 text-xs mt-1.5 leading-relaxed">
            Юрист · Медиатор · Бизнес-тренер ICF
          </div>
        </div>
      </div>

      {/* Mobile photo */}
      <div className="lg:hidden relative w-full h-72">
        <Image
          src="/photos/elena-standing.png"
          alt="Елена Анатольевна Криворучко"
          fill
          quality={95}
          className="object-contain object-bottom"
          priority
        />
      </div>
    </section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────────── */
function About() {
  const specializations = [
    {
      icon: <IconScale className="w-6 h-6 text-gold-500" />,
      title: "Досудебное урегулирование",
      text: "Разрешаю споры с пациентами и клиентами без обращения в суд — быстро, с минимальными потерями для бизнеса.",
    },
    {
      icon: <IconGavel className="w-6 h-6 text-gold-500" />,
      title: "Защита в суде",
      text: "Представляю интересы в судах по трудовым спорам, врачебным ошибкам, претензиям о вреде здоровью.",
    },
    {
      icon: <IconDocument className="w-6 h-6 text-gold-500" />,
      title: "Документация и аудит",
      text: "Готовые комплекты документов и аудит документооборота для клиник, СПА-отелей и салонов красоты.",
    },
  ];

  const education = [
    "Юрист (высшее)", "Журналист (высшее)",
    "Медиатор", "Антикризисное управление",
    "Менеджмент санаторно-курортного дела",
    "Юриспруденция в медицине",
    "Коуч — сертификат ICF",
    "Бизнес-тренер (международный сертификат)",
  ];

  return (
    <section id="about" className="py-section bg-white">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: photo + credentials */}
          <div className="space-y-6 reveal">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-sm">
              <Image
                src="/photos/elena-about.jpg"
                alt="Елена Криворучко"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["ИП Криворучко Е. А.", "ИНН 780500044976", "ОГРНИП 323784700407773", "Санкт-Петербург"].map((item) => (
                <div key={item} className="bg-gray-50 rounded-lg px-4 py-3 text-xs text-ink-500 font-mono border border-gray-200">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right: bio */}
          <div className="space-y-10 reveal reveal-delay-2">
            <div>
              <div className="eyebrow mb-4">О себе</div>
              <h2 className="font-display text-display-lg font-medium text-burgundy-900 mb-2">
                Елена Анатольевна Криворучко
              </h2>
              <p className="text-gold-600 text-lg font-medium mb-6">
                Юрист для медицинских организаций, салонов красоты,
                СПА-предприятий, отелей и курортов
              </p>
              <p className="text-ink-600 leading-relaxed">
                Консультирую и помогаю в правовом поле в решении сложных проблем
                бизнеса организациям эстетической медицины и пластической хирургии,
                СПА-организациям, салонам красоты, предприятиям маникюра и педикюра.
              </p>
            </div>

            <div className="space-y-5">
              {specializations.map((s) => (
                <div key={s.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-burgundy-900 flex items-center justify-center">
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-burgundy-900 mb-0.5">{s.title}</h3>
                    <p className="text-sm text-ink-500 leading-relaxed">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-display text-lg font-medium text-burgundy-900 mb-3">
                Образование и квалификации
              </h3>
              <div className="flex flex-wrap gap-2">
                {education.map((e) => (
                  <span key={e} className="chip text-xs">{e}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── EVENTS ──────────────────────────────────────────────────────── */
function Events() {
  const events = [
    {
      title: "МЭКСПА Бизнес-форум",
      role: "Основатель и руководитель",
      desc: "Юридический и медико-эстетический бизнес-форум. Ключевая площадка для профессионалов индустрии красоты и медицины.",
      link: "https://mecspa.ru/",
      tg: "https://t.me/mecspa",
    },
    {
      title: "СПА-ПРЕМИЯ",
      role: "Основатель",
      desc: "Премия для лучших СПА-предприятий страны. Признание профессионального совершенства в индустрии.",
      link: "https://spaawards.ru/",
      tg: "https://t.me/spaawards",
    },
    {
      title: "Конгресс «СПА-Бизнес 2026»",
      role: "Организатор",
      desc: "Стратегии, менеджмент, маркетинг и право для руководителей СПА-предприятий.",
    },
    {
      title: "Юридическая конференция по косметологии 2026",
      role: "Организатор",
      desc: "Актуальные правовые вопросы для косметологических организаций.",
    },
    {
      title: "ПодологияПрофи",
      role: "Основатель и руководитель",
      desc: "Юридическая конференция для специалистов подологии.",
    },
    {
      title: "Семинар по налогам для бьюти и медицины",
      role: "Организатор 2026",
      desc: "Налоговые вопросы для медицинских, СПА и бьюти-предприятий.",
    },
  ];

  return (
    <section id="events" className="py-section bg-burgundy-900">
      <div className="container-site">
        <div className="text-center mb-14 reveal">
          <div className="eyebrow justify-center mb-4 text-gold-400">Мероприятия</div>
          <h2 className="font-display text-display-lg font-medium text-white mb-4">
            Организатор отраслевых событий
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Создаю профессиональные площадки для диалога экспертов бьюти-индустрии,
            эстетической медицины и права
          </p>
        </div>

        <div className="reveal reveal-delay-1"><EventsCarousel /></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map((e, i) => (
            <div key={e.title} className={`bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 duration-300 reveal reveal-delay-${Math.min(i + 1, 6)}`}>
              <div className="chip-gold mb-3 text-xs">{e.role}</div>
              <h3 className="font-display text-white font-medium mb-2">{e.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{e.desc}</p>
              {e.link && (
                <div className="flex gap-3">
                  <a href={e.link} target="_blank" rel="noopener"
                    className="inline-flex items-center gap-1 text-xs font-medium text-white border border-white/25 rounded px-2.5 py-1 hover:border-gold-400 hover:text-gold-400 transition-colors">
                    Сайт →
                  </a>
                  {e.tg && (
                    <a href={e.tg} target="_blank" rel="noopener"
                      className="inline-flex items-center gap-1 text-xs font-medium text-white border border-white/25 rounded px-2.5 py-1 hover:border-gold-400 hover:text-gold-400 transition-colors">
                      Telegram →
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── EXPERTISE ──────────────────────────────────────────────────── */
function Expertise() {
  const forums = [
    "Конгресс по нежелательным явлениям в эстетической косметологии AEC",
    "Intercharm Professional",
    "НКК — Национальный конгресс косметологов",
    "IECTC — международный конгресс",
    "SalonWeek",
    "МЭКСПА",
    "Юридическая конференция по косметологии",
  ];

  return (
    <section className="py-section bg-gray-50">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <div className="eyebrow mb-4">Экспертиза</div>
              <h2 className="font-display text-display-lg font-medium text-burgundy-900 mb-4">
                Спикер и модератор
              </h2>
              <p className="text-ink-600 leading-relaxed mb-6">
                Выступаю на форумах и международных конгрессах по медицине,
                эстетической медицине, пластической хирургии и салонному бизнесу.
                Приглашённый лектор в учебных организациях.
              </p>
              <p className="text-ink-500 text-sm leading-relaxed">
                Публикации в отраслевых журналах, комментарии для СМИ.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-burgundy-900 mb-3 text-sm uppercase tracking-wide">
                Форумы и конгрессы
              </h3>
              <div className="space-y-2">
                {forums.map((f) => (
                  <div key={f} className="flex items-start gap-3 text-sm text-ink-600">
                    <span className="text-gold-500 mt-0.5 flex-shrink-0">—</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-96 lg:h-[500px]">
            <Image
              src="/photos/elena-expertise.jpg"
              alt="Елена Криворучко на мероприятии"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ──────────────────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-section bg-white">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="eyebrow mb-4">Контакты</div>
            <h2 className="font-display text-display-lg font-medium text-burgundy-900 mb-4">
              Получить консультацию
            </h2>
            <p className="text-ink-500 mb-8 leading-relaxed">
              Опишите вашу ситуацию — Елена Анатольевна изучит и свяжется
              с вами для обсуждения возможных решений.
            </p>
            <ContactForm />
          </div>

          <div className="space-y-8">
            <div className="bg-gray-50 rounded-2xl p-8 space-y-6 border border-gray-200">
              <h3 className="font-display text-xl text-burgundy-900 font-medium">
                Елена Анатольевна Криворучко
              </h3>
              <div className="space-y-4">
                <a href="tel:+79112171100" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-burgundy-600 flex items-center justify-center text-white flex-shrink-0">
                    <IconPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400 uppercase tracking-wide">Телефон</div>
                    <div className="text-ink-900 font-medium group-hover:text-burgundy-600 transition-colors">
                      +7 911 217 11-00
                    </div>
                  </div>
                </a>

                <a href="mailto:kearf@yandex.ru" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-burgundy-600 flex items-center justify-center text-white flex-shrink-0">
                    <IconMail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400 uppercase tracking-wide">Email</div>
                    <div className="text-ink-900 font-medium group-hover:text-burgundy-600 transition-colors">
                      kearf@yandex.ru
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-burgundy-600 flex items-center justify-center text-white flex-shrink-0">
                    <IconUsers className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400 uppercase tracking-wide mb-1">Социальные сети</div>
                    <div className="flex gap-3">
                      <a href="https://t.me/elenakrivoruchkolawyer" target="_blank" rel="noopener"
                        className="text-sm text-burgundy-600 hover:text-burgundy-500 font-medium">
                        Telegram
                      </a>
                      <a href="https://vk.ru/elena_a.krivoruchko" target="_blank" rel="noopener"
                        className="text-sm text-burgundy-600 hover:text-burgundy-500 font-medium">
                        ВКонтакте
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-burgundy-600 flex items-center justify-center text-white flex-shrink-0">
                    <IconCalendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400 uppercase tracking-wide">Адрес</div>
                    <div className="text-ink-900 font-medium">г. Санкт-Петербург</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-burgundy-900 rounded-2xl p-6 text-white">
              <div className="chip-gold mb-3">МЭКСПА Бизнес-форум</div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Юридический и медико-эстетический бизнес-форум для профессионалов индустрии
              </p>
              <a href="https://mecspa.ru/" target="_blank" rel="noopener"
                className="text-gold-400 text-sm hover:text-gold-300 font-medium flex items-center gap-1">
                mecspa.ru <IconArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ──────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-burgundy-900 border-t border-white/10 py-10">
      <div className="container-site">
        <div className="flex flex-col md:flex-row justify-between gap-6 text-sm text-white/40">
          <div className="space-y-1">
            <div className="text-white font-display text-base font-medium">Е. А. Криворучко</div>
            <div>ИП Криворучко Елена Анатольевна</div>
            <div>ИНН 780500044976 · ОГРНИП 323784700407773</div>
          </div>
          <div className="space-y-1 text-right">
            <div className="text-white/60">+7 911 217 11-00</div>
            <div>kearf@yandex.ru</div>
            <div>Санкт-Петербург</div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-6 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/30">
          <div>© {new Date().getFullYear()} Криворучко Елена Анатольевна. Все права защищены.</div>
          <div className="flex gap-4">
            <a href="https://mecspa.ru/" target="_blank" rel="noopener" className="hover:text-white/60 transition-colors">МЭКСПА</a>
            <a href="https://spaawards.ru/" target="_blank" rel="noopener" className="hover:text-white/60 transition-colors">СПА-ПРЕМИЯ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE ──────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <ServicesSection />
        <Events />
        <Expertise />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
