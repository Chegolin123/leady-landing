# Архитектура проекта leady-landing

## Стек
- **Next.js 16** (App Router)
- **React 19 + TypeScript 5**
- **Tailwind CSS v4**
- **Framer Motion** — анимации
- **Three.js / R3F / Drei** — 3D-фон

---

## Диаграмма зависимостей

```mermaid
graph TD
    %% Data Layer
    subgraph "Data Layer (src/content/)"
        T[tariffs.ts]
        M[marketing.ts] -.-> T
    end

    %% Components
    subgraph "UI Components (src/components/)"
        Icon[Icon.tsx]
        Hero[Hero.tsx] --> M & T & Icon
        Pricing[Pricing.tsx] --> M & T & Icon
        Features[Features.tsx] --> Icon
        FAQ[FAQ.tsx] --> T & Icon
        CTA[CTA.tsx] --> M & Icon
        Navbar[Navbar.tsx] --> M & Icon
        HowItWorks[HowItWorks.tsx]
        Footer[Footer.tsx]
        ThreeBG[ThreeBackground.tsx]
        CursorGlow[CursorGlow.tsx] -.-x|unused| Z[ ]
    end

    %% Pages
    subgraph "Pages (src/app/)"
        Layout[layout.tsx] --> Navbar & Footer
        Home[page.tsx] --> Hero & ThreeBG & Pricing & Features & HowItWorks & FAQ & CTA
        Checkout[checkout/page.tsx] --> T & Icon
        Activate[activate/page.tsx] --> Icon
        Salons[salons/page.tsx] --> M & T
        Autoservice[autoservice/page.tsx] --> M & T
        Realtor[realtor/page.tsx] --> M & T
        Offer[offer/page.tsx] --> T
        HowItWorksPage[how-it-works/page.tsx] --> Icon
        Privacy[privacy/page.tsx] --> Icon
        Contacts[contacts/page.tsx] --> Icon
        NotFound[not-found.tsx] --> Icon
    end

    subgraph "API Routes"
        API[api/bots/activate/route.ts]
    end

    style CursorGlow fill:#666,stroke:#444,stroke-dasharray: 4
    style Z fill:none,stroke:none
```

## Таблица маршрутов

| Маршрут | Тип | Описание | Зависимости |
|---------|-----|----------|-------------|
| `/` | static | Главная (Hero + Features + Pricing + FAQ + CTA) | 6 компонентов |
| `/checkout` | static | Оформление подписки | tariffs, Icon |
| `/activate` | static | Активация Telegram-бота | Icon |
| `/api/bots/activate` | dynamic | Прокси на backend API | next/server |
| `/how-it-works` | static | Инструкция по активации | Icon |
| `/offer` | static | Публичная оферта | tariffs |
| `/privacy` | static | Политика конфиденциальности | Icon |
| `/contacts` | static | Контакты | Icon |
| `/salons` | static | Лендинг "CRM для салона красоты" | marketing, tariffs |
| `/autoservice` | static | Лендинг "CRM для автосервиса" | marketing, tariffs |
| `/realtor` | static | Лендинг "CRM для недвижимости" | marketing, tariffs |

## Топ зависимостей

| Модуль | Кто импортирует |
|--------|----------------|
| `Icon.tsx` | Hero, Pricing, Features, FAQ, CTA, Navbar, checkout, activate, how-it-works, privacy, contacts, not-found |
| `tariffs.ts` | marketing, Pricing, checkout, Hero, FAQ, salons, autoservice, realtor, offer |
| `marketing.ts` | Hero, Pricing, CTA, Navbar, salons, autoservice, realtor |

## Заметки
- `CursorGlow.tsx` — мёртвый код (нигде не импортируется)
- `ThreeBackground.tsx` — использует только external-пакеты
- `Icon.tsx` — центральный компонент (самая высокая связанность)
- После Спринта 1: все тарифы и CTA идут из единого data-layer
