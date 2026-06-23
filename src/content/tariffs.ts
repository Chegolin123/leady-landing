export type TariffId = "base" | "pro";

export type TariffPlan = {
  id: TariffId;
  name: string;
  price: number;
  priceLabel: string;
  shortDescription: string;
  detailsDescription: string;
  features: string[];
  popular?: boolean;
  highlight?: string;
  cta: string;
  checkoutCta: string;
  managersLabel: string;
  leadsLabel: string;
  trialLabel?: string;
  upgradeNote?: string;
};

export const tariffs: TariffPlan[] = [
  {
    id: "base",
    name: "Базовый",
    price: 999,
    priceLabel: "999",
    shortDescription: "1 менеджер, до 20 новых сделок/мес, свой бот",
    detailsDescription: "Для небольших команд до 1 менеджера",
    features: [
      "Сделки со статусами (Новый → В работе → Оплачен → Отказ)",
      "Контакты клиентов (имя, телефон, история)",
      "Свой Telegram-бот",
      "До 1 менеджера",
      "До 20 новых сделок в месяц",
      "Бесплатный пробный период — 1 неделя",
    ],
    highlight: "1 неделя бесплатно",
    cta: "Попробовать бесплатно",
    checkoutCta: "Перейти к оплате",
    managersLabel: "До 1 менеджера",
    leadsLabel: "До 20 новых сделок в месяц",
    trialLabel: "Бесплатный пробный период — 1 неделя",
  },
  {
    id: "pro",
    name: "Pro",
    price: 2999,
    priceLabel: "2 999",
    shortDescription: "10 менеджеров, без лимита, YooKassa, кастомные статусы",
    detailsDescription: "Для растущих команд до 10 менеджеров",
    features: [
      "Всё из Базового",
      "Свой Telegram-бот",
      "Кастомные статусы сделок",
      "До 10 менеджеров",
      "Без лимита по лидам",
      "Встроенная оплата (YooKassa: карты + СБП)",
      "Статистика: воронка + отчёты",
      "Задачи и напоминания",
    ],
    popular: true,
    highlight: "Скидка 20% на первый месяц",
    cta: "Купить",
    checkoutCta: "Перейти к оплате",
    managersLabel: "До 10 менеджеров",
    leadsLabel: "Без лимита по лидам",
    upgradeNote: "Апгрейд с Базового: скидка 20% на первый месяц Pro",
  },
];

export const tariffById = Object.fromEntries(tariffs.map((tariff) => [tariff.id, tariff])) as Record<TariffId, TariffPlan>;

export const defaultTariffId: TariffId = "base";
