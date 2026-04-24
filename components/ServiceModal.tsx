"use client";

import { useState } from "react";
import { IconArrowRight } from "@/components/Icons";

const SERVICES = [
  {
    num: "01",
    title: "Аудит документации",
    desc: "Готовые комплекты документов, актуализация и внедрение в работу вашей организации.",
  },
  {
    num: "02",
    title: "Подготовка и сопровождение проверок",
    desc: "Защита интересов при проверках контролирующих органов: Роспотребнадзор, Росздравнадзор и другие.",
  },
  {
    num: "03",
    title: "Претензии и потребительский экстремизм",
    desc: "Защита от необоснованных претензий клиентов и пациентов, работа с жалобами.",
  },
  {
    num: "04",
    title: "Досудебное урегулирование споров",
    desc: "Разрешение конфликтов без суда — экономия времени и ресурсов вашего бизнеса.",
  },
  {
    num: "05",
    title: "Представительство в судах",
    desc: "Защита в трудовых спорах, спорах с пациентами, делах о врачебных ошибках и вреде здоровью.",
  },
  {
    num: "06",
    title: "Абонентское юридическое обслуживание",
    desc: "Постоянная правовая поддержка вашей организации на выгодных условиях.",
  },
  {
    num: "07",
    title: "Дистанционное сопровождение",
    desc: "Индивидуальная помощь по вопросам, связанным с осуществлением профессиональной деятельности.",
  },
  {
    num: "08",
    title: "Открытие медицинских и СПА-предприятий",
    desc: "Юридическое сопровождение с нуля: лицензирование, документация, регистрация.",
  },
];

export function ServicesSection() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", org: "", position: "", comment: "" });

  function openModal(title: string) {
    setSelected(title);
    setSubmitted(false);
    setForm({ name: "", phone: "", org: "", position: "", comment: "" });
    setOpen(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="services" className="py-section bg-white">
      <div className="container-site">
        {/* Header */}
        <div className="mb-14 reveal">
          <div className="eyebrow mb-4">Услуги</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-display-lg font-medium text-burgundy-900 max-w-xl">
              Правовая защита вашего бизнеса
            </h2>
            <p className="text-ink-500 max-w-sm text-sm leading-relaxed">
              Содержание каждого пакета — по запросу. Возможна{" "}
              <span className="text-burgundy-600 font-medium">
                индивидуальная подборка документов
              </span>{" "}
              под требования вашей организации.
            </p>
          </div>
        </div>

        {/* Services list — две колонки как у назипова */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              className={`bg-white p-8 flex flex-col gap-4 group hover:bg-gray-50 hover:-translate-y-0.5 transition-all duration-300 reveal reveal-delay-${Math.min(i + 1, 6)}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-mono text-gold-500 tracking-widest pt-1">{s.num}</span>
                <h3 className="flex-1 font-display text-lg font-medium text-burgundy-900 leading-snug">
                  {s.title}
                </h3>
              </div>
              <p className="text-sm text-ink-500 leading-relaxed pl-8">{s.desc}</p>
              <button
                onClick={() => openModal(s.title)}
                className="pl-8 mt-auto flex items-center gap-2 text-sm text-burgundy-600 hover:text-gold-600 font-medium transition-colors group-hover:gap-3"
              >
                Содержание по запросу <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-burgundy-900/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-elevated w-full max-w-md p-8 z-10">
            {!submitted ? (
              <>
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 text-ink-300 hover:text-ink-700 text-xl leading-none"
                >
                  ✕
                </button>
                <div className="eyebrow mb-3">Запрос содержания</div>
                <h3 className="font-display text-display-sm font-medium text-burgundy-900 mb-1">
                  {selected}
                </h3>
                <p className="text-sm text-ink-500 mb-6">
                  Укажите ваши данные — пришлю состав пакета и стоимость.{" "}
                  <span className="text-gold-600">Возможна индивидуальная подборка.</span>
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    className="input text-sm"
                    placeholder="Ваше имя *"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    className="input text-sm"
                    placeholder="Телефон *"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                  <input
                    className="input text-sm"
                    placeholder="Организация *"
                    required
                    value={form.org}
                    onChange={(e) => setForm({ ...form, org: e.target.value })}
                  />
                  <input
                    className="input text-sm"
                    placeholder="Должность"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                  />
                  <textarea
                    className="input text-sm resize-none"
                    placeholder="Комментарий (необязательно)"
                    rows={2}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  />
                  <button type="submit" className="btn-primary w-full justify-center mt-2">
                    Отправить запрос
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-burgundy-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-burgundy-600 text-2xl">✓</span>
                </div>
                <h3 className="font-display text-display-sm text-burgundy-900 mb-2">Запрос отправлен</h3>
                <p className="text-ink-500 text-sm mb-6">
                  Елена Анатольевна свяжется с вами в ближайшее время.
                </p>
                <button onClick={() => setOpen(false)} className="btn-secondary">
                  Закрыть
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
