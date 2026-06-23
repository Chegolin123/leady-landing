import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">
          <Icon name="arrow_forward" size={14} className="rotate-180" /> На главную
        </Link>

        <h1 className="text-4xl font-headline font-bold mb-8">Политика обработки персональных данных</h1>

        <div className="glass-card rounded-2xl p-8">
          <div className="prose prose-invert max-w-none space-y-6 text-text-secondary text-sm leading-relaxed">
            <p>
              Настоящая Политика разработана в соответствии с требованиями Федерального закона
              от 27.07.2006 № 152-ФЗ «О персональных данных».
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">1. Общие положения</h2>
            <p>
              Самозанятый Чеголин Алексей Михайлович, ИНН 502714865303, обрабатывает
              персональные данные Пользователя на основании настоящей Политики и
              Пользовательского соглашения (оферты).
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">2. Категории обрабатываемых ПД</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Фамилия, имя, отчество</li>
              <li>Telegram ID, username</li>
              <li>Номер телефона</li>
              <li>Адрес электронной почты</li>
            </ul>

            <h2 className="text-lg font-headline font-bold text-text-primary">3. Цели обработки</h2>
            <p>Предоставление доступа к CRM-системе Leady через Telegram-бота. Идентификация пользователей. Обработка сделок и контактов в рамках пользовательского соглашения.</p>

            <h2 className="text-lg font-headline font-bold text-text-primary">4. Срок действия согласия</h2>
            <p>
              Согласие на обработку ПД действует с момента акцепта оферты до отзыва Пользователем,
              но не ранее чем через 90 календарных дней после прекращения действия лицензии
              (архивный срок хранения). По истечении указанного срока ПД подлежат уничтожению.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">5. Отзыв согласия</h2>
            <p>
              Пользователь вправе отозвать согласие через команду /revoke_consent в боте.
              Отзыв не имеет обратной силы (152-ФЗ ст.9 ч.2). Данные, обработанные до отзыва,
              сохраняются до конца оплаченного периода + 90 дней.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">6. Хранение данных</h2>
            <p>
              Все ПД хранятся исключительно на сервере на территории РФ.
              Финансовые документы (чеки YooKassa) хранятся 5 лет в обезличенном виде (402-ФЗ).
              Трансграничная передача: данные передаются на серверы Telegram (зарубежные)
              в объёме, необходимом для функционирования сервиса.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">7. Меры защиты</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Шифрование токенов ботов (AES-256-GCM)</li>
              <li>Изоляция данных арендаторов (Row-Level Security PostgreSQL)</li>
              <li>Аудит всех операций с ПД</li>
              <li>Автоматическое уничтожение по истечении срока хранения</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
