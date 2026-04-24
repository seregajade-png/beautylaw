"use client";

import { useState } from "react";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", org: "", position: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">✓</div>
        <h3 className="font-display text-display-sm text-burgundy-900 mb-2">Заявка отправлена</h3>
        <p className="text-ink-500">Елена Анатольевна свяжется с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          className="input"
          placeholder="Ваше имя *"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="input"
          placeholder="Телефон *"
          required
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          className="input"
          placeholder="Организация *"
          required
          value={form.org}
          onChange={(e) => setForm({ ...form, org: e.target.value })}
        />
        <input
          className="input"
          placeholder="Должность"
          value={form.position}
          onChange={(e) => setForm({ ...form, position: e.target.value })}
        />
      </div>
      <textarea
        className="input resize-none"
        placeholder="Опишите вашу ситуацию или вопрос"
        rows={4}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />
      <button type="submit" className="btn-primary btn-lg w-full sm:w-auto justify-center">
        Отправить заявку
      </button>
      <p className="text-xs text-ink-300 mt-2">
        Нажимая «Отправить», вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}
