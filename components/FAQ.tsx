"use client";

import { useState } from "react";
import { IconChevronDown } from "@/components/Icons";

const FAQS = [
  {
    q: "Работаете ли вы с организациями не из Санкт-Петербурга?",
    a: "Да, работаю по всей России в дистанционном формате. Консультации, аудит документации, подготовка договоров и правовых заключений — всё это доступно онлайн.",
  },
  {
    q: "Что входит в аудит документации?",
    a: "Проверка всех договоров с клиентами и пациентами, согласий на медицинское вмешательство и обработку персональных данных, трудовых договоров, внутренних регламентов и локальных актов. По итогам — подробный отчёт с рекомендациями.",
  },
  {
    q: "Как быстро вы реагируете на претензии от пациентов?",
    a: "При абонентском обслуживании — в течение нескольких часов. При разовом обращении — в течение 1 рабочего дня. Чем раньше вы обратитесь после получения претензии, тем больше инструментов для её урегулирования.",
  },
  {
    q: "Чем вы отличаетесь от обычного юриста?",
    a: "Я специализируюсь исключительно на медицинском праве, бьюти-индустрии и сфере СПА. Знаю специфику проверок Роспотребнадзора и Росздравнадзора, требования к лицензированию, типичные претензии пациентов. Это узкая экспертиза, а не общая юридическая практика.",
  },
  {
    q: "Какие документы нужны для получения медицинской лицензии?",
    a: "Перечень зависит от вида деятельности и организационно-правовой формы. На консультации я составлю точный список, помогу собрать пакет и буду сопровождать весь процесс лицензирования — от подачи до получения.",
  },
  {
    q: "Что делать, если клиент угрожает судом или жалобой в Роспотребнадзор?",
    a: "Не паниковать и не игнорировать. Свяжитесь со мной — разберём ситуацию, оценим риски и выстроим стратегию. В большинстве случаев конфликт удаётся урегулировать в досудебном порядке.",
  },
  {
    q: "Возможно ли абонентское юридическое обслуживание?",
    a: "Да, это одна из ключевых услуг. Абонент получает ответы на текущие вопросы, проверку договоров, помощь при проверках и поддержку в досудебных ситуациях на постоянной основе. Условия обсуждаются индивидуально.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-section bg-gray-50">
      <div className="container-site">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <div className="eyebrow justify-center mb-4">FAQ</div>
            <h2 className="font-display text-display-lg font-medium text-burgundy-900">
              Частые вопросы
            </h2>
          </div>

          <div className="space-y-2">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}>
                  <div
                    className={`rounded-xl border transition-all duration-300 ${
                      isOpen ? "border-burgundy-200 bg-white shadow-soft" : "border-gray-200 bg-white hover:border-burgundy-100"
                    }`}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-medium text-burgundy-900 leading-snug">{faq.q}</span>
                      <IconChevronDown
                        className={`w-5 h-5 flex-shrink-0 text-gold-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      className="overflow-hidden transition-all duration-300 ease-in-out"
                      style={{ maxHeight: isOpen ? "400px" : "0px" }}
                    >
                      <p className="px-6 pb-5 text-ink-500 leading-relaxed text-sm">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center reveal">
            <p className="text-ink-500 text-sm mb-4">Не нашли ответ на свой вопрос?</p>
            <a href="#contact" className="btn-primary">
              Задать вопрос
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
