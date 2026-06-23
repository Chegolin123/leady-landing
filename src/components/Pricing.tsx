"use client";
import { motion } from "framer-motion";
import { Icon } from "@/components/Icon";
import { checkoutHref } from "@/content/marketing";
import { tariffs } from "@/content/tariffs";

const teaserPlan = {
  name: "Ultra",
  priceLabel: "СКОРО",
  description: "",
  highlight: "",
};

export function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-text-primary mb-4">
            Прозрачные{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              тарифы
            </span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-xl mx-auto">
            Оплата раз в месяц. Отменить можно в любой момент.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tariffs.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl p-6 sm:p-8 text-center transition-all ${
                plan.popular ? "glass-card border-primary/30 bg-primary/5" : "glass-card"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-headline font-bold uppercase tracking-wider px-4 py-1 rounded-full glow-button">
                  Популярный
                </span>
              )}

              <h3 className="text-xl font-headline font-bold mb-1 text-text-primary">{plan.name}</h3>
              <p className="text-text-secondary text-sm mb-6">{plan.detailsDescription}</p>

              <div className="mb-6">
                <span className="text-5xl font-headline font-extrabold text-text-primary">{plan.priceLabel}</span>
                <span className="text-text-secondary ml-1">₽/мес</span>
              </div>

              {plan.highlight && (
                <p className="text-tertiary text-sm font-headline font-bold mb-4">{plan.highlight}</p>
              )}

              <ul className="space-y-3 mb-8 text-left">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span className="text-tertiary mt-0.5 shrink-0">
                      <Icon name="check_circle" size={16} />
                    </span>
                    <span className="text-text-primary">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.upgradeNote && (
                <div className="mb-6 py-3 px-4 rounded-xl bg-primary/5 border border-primary/10">
                  <p className="text-primary text-xs font-headline font-bold uppercase tracking-wider">
                    {plan.upgradeNote}
                  </p>
                </div>
              )}

              <a
                href={checkoutHref(plan.id)}
                className={`block text-center py-3.5 px-6 rounded-xl font-headline font-bold text-sm uppercase tracking-wider transition-all ${
                  plan.popular
                    ? "bg-primary text-white hover:scale-105 glow-button"
                    : "border border-primary/30 text-primary hover:bg-primary/10"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}

          <div className="relative rounded-2xl p-6 sm:p-8 text-center transition-all glass-card">
            <h3 className="text-xl font-headline font-bold mb-1 text-text-primary">{teaserPlan.name}</h3>
            <p className="text-text-secondary text-sm mb-6">{teaserPlan.description}</p>
            <div className="mb-6">
              <span className="text-3xl font-headline font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                {teaserPlan.priceLabel}
              </span>
            </div>
            <div className="mb-8 py-4 text-text-secondary/40 text-sm italic space-y-1">
              <p>Нечто большее.</p>
              <p>Для тех, кому мало Pro.</p>
            </div>
            <span className="block text-center py-3.5 px-6 rounded-xl font-headline font-bold text-sm uppercase tracking-wider border border-white/10 text-text-secondary/40 cursor-not-allowed">
              СКОРО
            </span>
          </div>
        </div>

        <p className="text-center text-text-secondary text-sm mt-8">
          Без контрактов. Оплата через YooKassa с чеком (54-ФЗ). Для всех тарифов — скидка 20% на первый месяц.{" "}
          <a href="/offer" className="text-primary hover:underline">
            Публичная оферта
          </a>
        </p>
      </div>
    </section>
  );
}

