"use client";
import { motion } from "framer-motion";
import { Icon } from "@/components/Icon";
import { checkoutHref, supportEmail, supportTelegramHref, supportTelegram, marketingHighlights } from "@/content/marketing";

export function CTA() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass-card border-primary/20 rounded-3xl p-8 sm:p-12 overflow-hidden"
        >
          <div className="absolute -z-10 -inset-10 bg-primary/10 blur-[100px] rounded-full" />

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-text-primary mb-4">
            {marketingHighlights.finalCtaTitle}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              начать?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary mb-6 sm:mb-8 max-w-md mx-auto">
            {marketingHighlights.finalCtaDescription}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={checkoutHref()}
              className="bg-primary text-white px-8 py-4 rounded-xl font-headline font-bold text-lg hover:scale-105 active:scale-95 transition-transform glow-button flex items-center gap-2"
            >
              <span>{marketingHighlights.finalCtaButton}</span>
              <Icon name="arrow_forward" size={20} />
            </a>
            <a
              href="/how-it-works"
              className="border border-white/20 text-text-primary px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-white/5 hover:border-white/40 transition-all text-center"
            >
              Как активировать
            </a>
          </div>

          <p className="text-text-secondary/60 text-sm mt-6">
            Вопросы?{" "}
            <a href={"mailto:" + supportEmail} className="text-primary hover:underline">
              {supportEmail}
            </a>
            {" "}•{" "}
            <a href={supportTelegramHref} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {supportTelegram}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
