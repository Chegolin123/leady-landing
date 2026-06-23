import type { TariffId } from "@/content/tariffs";
import { defaultTariffId } from "@/content/tariffs";

export const checkoutHref = (tariffId: TariffId = defaultTariffId) => `/checkout?tariff=${tariffId}`;

export const supportEmail = "support@leadycrm.ru";
export const supportTelegram = "@LeadySupport";
export const supportTelegramHref = "https://t.me/LeadySupport";

export const marketingHighlights = {
  heroPrimaryCta: "Попробовать бесплатно",
  heroSecondaryCta: "Смотреть тарифы",
  heroPriceFrom: "от 999 ₽",
  heroTrial: "1 неделя",
  finalCtaTitle: "Готовы начать?",
  finalCtaDescription: "Попробуйте Leady с вашей командой. Без карты, без обязательств.",
  finalCtaButton: "Начать бесплатно",
};
