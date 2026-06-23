"use client";
import { motion } from "framer-motion";

const steps = [
  { step: "01", title: "Запусти бота", desc: "Перейди в @LeadyCRM_bot, нажми /start. Прими оферту — и ты уже в системе." },
  { step: "02", title: "Настрой компанию", desc: "Бот проведёт онбординг: название, тариф, приглашение менеджеров. 3 шага, 2 минуты." },
  { step: "03", title: "Создай первую сделку", desc: "Команда /new — и сделка в работе. Меняй статусы, добавляй клиентов." },
  { step: "04", title: "Расти", desc: "Входящие → клиенты. Лиды → сделки. Сделки → деньги. Всё в одном окне." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-text-primary mb-4">
            Как это{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              работает
            </span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-xl mx-auto">
            От первого входа до первых денег — 4 шага.
          </p>
        </motion.div>

        <div className="space-y-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 sm:gap-6 p-5 sm:p-6 rounded-2xl glass-card hover:bg-white/[0.05] transition-all"
            >
              <div className="text-4xl font-headline font-extrabold text-primary/30 shrink-0">
                {s.step}
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold mb-2 text-text-primary">
                  {s.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
