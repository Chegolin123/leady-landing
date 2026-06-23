"use client";
import { motion } from "framer-motion";
import { Icon } from "@/components/Icon";
import { checkoutHref, marketingHighlights } from "@/content/marketing";
import { tariffs } from "@/content/tariffs";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full" />
        <img
          src="/stitch/abstract-network.png"
          alt=""
          className="absolute right-0 top-0 w-full h-full object-cover opacity-[0.04] mix-blend-screen"
        />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 glass-card w-fit">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-tertiary">
              SaaS для малого бизнеса
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-headline font-extrabold text-text-primary leading-tight tracking-tight">
            CRM{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              прямо в Telegram
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-text-secondary max-w-lg leading-relaxed">
            Управляй сделками, клиентами и воронкой продаж не выходя из мессенджера.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href={checkoutHref()}
              className="bg-primary text-white px-8 py-4 rounded-xl font-headline font-bold text-lg hover:scale-105 active:scale-95 transition-transform glow-button flex items-center gap-2"
            >
              <span>{marketingHighlights.heroPrimaryCta}</span>
              <Icon name="arrow_forward" size={20} />
            </a>
            <a
              href="#pricing"
              className="border border-white/20 text-text-primary px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-white/5 hover:border-white/40 transition-all"
            >
              {marketingHighlights.heroSecondaryCta}
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 sm:pt-12 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-2xl font-headline font-bold text-text-primary">
                2 минуты
              </span>
              <span className="text-sm text-text-secondary">на сделку</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-headline font-bold text-text-primary">
                от {tariffs[0].price} ₽
              </span>
              <span className="text-sm text-text-secondary">в месяц</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-headline font-bold text-text-primary">
                {tariffs[0].trialLabel?.split(" — ")[0] || marketingHighlights.heroTrial}
              </span>
              <span className="text-sm text-text-secondary">{tariffs[0].trialLabel?.split(" — ")[1] || "бесплатно"}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative grid grid-cols-2 gap-4 p-4 glass-card rounded-3xl rotate-3 scale-105">
            <div className="col-span-2 h-64 rounded-xl overflow-hidden relative group shadow-2xl">
              <img
                className="w-full h-full object-cover"
                src="/stitch/dashboard-analytics.png"
                alt="Leady CRM дашборд — аналитика продаж"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/90 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <Icon name="monitoring" size={18} className="text-white" />
                </div>
                <span className="font-headline font-bold text-white text-sm">
                  Воронка продаж
                </span>
              </div>
            </div>

            <div className="h-40 rounded-xl glass-card flex flex-col items-center justify-center p-6 space-y-2 text-center group hover:bg-white/10 transition-colors">
              {/* Telegram paper plane icon */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-secondary">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z"/>
              </svg>
              <span className="font-headline font-bold text-sm">Telegram Бот</span>
            </div>
            <div className="h-40 rounded-xl glass-card flex flex-col items-center justify-center p-6 space-y-2 text-center group hover:bg-white/10 transition-colors">
              {/* Sales deal / funnel icon */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-tertiary">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" fill="currentColor"/>
              </svg>
              <span className="font-headline font-bold text-sm">Сделки</span>
            </div>

            <div className="absolute -z-10 -inset-10 bg-primary/20 blur-[100px] rounded-full" />
          </div>


        </motion.div>
      </div>
    </section>
  );
}
