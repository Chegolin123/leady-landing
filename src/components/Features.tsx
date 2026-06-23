"use client";
import { motion } from "framer-motion";
import { Icon } from "@/components/Icon";

const features = [
  {
    icon: "analytics",
    title: "Сделки со статусами",
    desc: "Создавай сделки одной командой. Двигай по воронке: Новый → В работе → Счёт → Выиграл. Полная история изменений.",
  },
  {
    icon: "chat_bubble",
    title: "База клиентов",
    desc: "Входящие сообщения автоматически создают карточку клиента. Конвертируй гостя в лид одним нажатием.",
  },
  {
    icon: "shield",
    title: "Безопасность данных",
    desc: "152-ФЗ compliant. Данные в РФ. Шифрование AES-256. RLS-изоляция между компаниями. Полный аудит.",
  },
  {
    icon: "rocket_launch",
    title: "Онбординг за 3 шага",
    desc: "Бот проведёт настройку. Пригласи менеджеров по коду. Они начнут работать сразу.",
  },
  {
    icon: "payments",
    title: "Встроенная оплата",
    desc: "YooKassa из коробки. Клиенты оплачивают прямо в боте. Чеки по 54-ФЗ автоматически.",
  },
  {
    icon: "smart_toy",
    title: "Свой Telegram-бот",
    desc: "У каждого клиента — персональный бот с именем, аватаркой и описанием. Ваш бренд в каждом сообщении.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-text-primary mb-4">
            Всё, что нужно для{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              продаж
            </span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-xl mx-auto">
            CRM-бот заменяет Excel, блокноты и потерянные заявки. Всё в одном месте.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card rounded-2xl p-5 sm:p-6 hover:bg-white/[0.06] hover:border-white/20 transition-all"
            >
              <Icon name={f.icon} size={28} className="text-primary mb-4 block" />
              <h3 className="text-lg font-headline font-bold mb-2 text-text-primary">
                {f.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
