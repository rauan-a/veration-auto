"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // TODO: connect form to WhatsApp / Telegram / backend
    // Пример вариантов интеграции:
    // 1) Отправка через API route (Next.js) на почту / CRM.
    // 2) Формирование ссылки wa.me с текстом заявки для отправки в WhatsApp.
    // 3) Интеграция с Telegram Bot API.

    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <section id="booking" className="relative bg-graphite-950 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze-400">
            Запись на сервис
          </p>
          <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">
            Оставьте заявку
          </h2>
          <p className="mt-3 text-sm text-steel-400">
            Мы свяжемся с вами, чтобы согласовать удобное время визита.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12 rounded-md border border-graphite-700 bg-graphite-900 p-6 sm:p-9">
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center animate-fade-in">
              <CheckCircle2 size={46} className="text-bronze-400" />
              <p className="font-display text-xl text-white">
                Спасибо! Заявка отправлена. Мы свяжемся с вами.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-sm text-bronze-400 underline-offset-4 hover:underline focus-ring"
              >
                Отправить ещё одну заявку
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Имя" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ваше имя"
                  className="form-input"
                />
              </Field>

              <Field label="Телефон" htmlFor="phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+7 ___ ___ __ __"
                  className="form-input"
                />
              </Field>

              <Field label="Марка автомобиля" htmlFor="car">
                <input
                  id="car"
                  name="car"
                  type="text"
                  placeholder="Например, Toyota Camry"
                  className="form-input"
                />
              </Field>

              <Field label="Услуга" htmlFor="service">
                <select id="service" name="service" defaultValue="" className="form-input">
                  <option value="" disabled>
                    Выберите услугу
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Комментарий" htmlFor="comment" full>
                <textarea
                  id="comment"
                  name="comment"
                  rows={4}
                  placeholder="Опишите проблему или пожелание"
                  className="form-input resize-none"
                />
              </Field>

              <button
                type="submit"
                className="sm:col-span-2 mt-2 rounded-sm bg-bronze-500 px-6 py-3.5 text-sm font-medium text-graphite-950 transition-colors hover:bg-bronze-400 focus-ring"
              >
                Отправить заявку
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
  full,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-medium uppercase tracking-wide text-steel-400">
        {label}
      </label>
      {children}
    </div>
  );
}
