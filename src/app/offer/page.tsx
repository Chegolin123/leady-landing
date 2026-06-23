import Link from "next/link";
import { tariffs } from "@/content/tariffs";

export default function OfferPage() {
  const base = tariffs[0];
  const pro = tariffs[1];
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-block">
          ← На главную
        </Link>

        <h1 className="text-3xl font-headline font-bold mb-8">Пользовательское соглашение (Оферта)</h1>

        <div className="glass-card rounded-2xl p-8">
          <div className="prose prose-invert max-w-none space-y-6 text-text-secondary text-sm leading-relaxed">

            <h2 className="text-lg font-headline font-bold text-text-primary">1. Преамбула</h2>
            <p>
              Самозанятый Чеголин Алексей Михайлович, ИНН 502714865303, именуемый «Оператор»,
              и Пользователь, акцептовавший настоящую оферту, заключили настоящее соглашение.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">2. Предмет договора</h2>
            <p>
              Оператор предоставляет Пользователю доступ к CRM-системе Leady через
              Telegram-бота на условиях ежемесячной подписки.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">3. Тарифы и оплата</h2>
            <p><strong>{base.name}</strong>: {base.price} руб/мес. {base.managersLabel}, {base.leadsLabel}. {base.trialLabel}.</p>
            <p><strong>{pro.name}</strong>: {pro.priceLabel} руб/мес. {pro.managersLabel}, {pro.leadsLabel}, кастомные статусы, встроенная оплата YooKassa. {pro.highlight}.</p>
            <p>{pro.upgradeNote}.</p>
            <p>
              Оплата через YooKassa. Чек выдаётся автоматически (54-ФЗ).
              Лицензия активируется в течение 15 минут после успешной оплаты.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">4. Обработка персональных данных (152-ФЗ)</h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Оператор обрабатывает ПД Пользователя на основании настоящего соглашения.</li>
              <li><strong>Срок действия согласия:</strong> до отзыва Пользователем, но не ранее 90 дней после прекращения лицензии (152-ФЗ ст.9 ч.4).</li>
              <li>Отзыв согласия не имеет обратной силы (152-ФЗ ст.9 ч.2).</li>
              <li>Финансовые документы (чеки YooKassa) хранятся 5 лет в обезличенном виде (402-ФЗ).</li>
              <li>Данные хранятся исключительно на сервере на территории РФ.</li>
              <li>Трансграничная передача: серверы Telegram (зарубежные) — в объёме, необходимом для функционирования сервиса.</li>
              <li><strong>Порядок уничтожения ПД:</strong> по истечении срока хранения (лицензия + 90 дней) персональные данные подлежат автоматическому уничтожению без возможности восстановления. Уничтожение производится автоматически (pg_cron).</li>
            </ol>

            <h2 className="text-lg font-headline font-bold text-text-primary">5. Права и обязанности</h2>
            <p>
              Пользователь обязуется не передавать доступ третьим лицам за пределами квоты
              менеджеров. Оператор обязуется обеспечить доступность сервиса на уровне 99% (SLA).
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">6. Ответственность сторон</h2>
            <p>
              Оператор не несёт ответственности за ограничения доступа к Telegram
              на территории РФ. При утечке ПД по вине Оператора — ответственность согласно 152-ФЗ.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">7. Срок действия и расторжение</h2>
            <p>
              Соглашение действует с момента акцепта до окончания оплаченного периода.
              Расторжение — по инициативе любой стороны. При расторжении данные хранятся 90 дней.
            </p>
            <p>
              <strong>Управление согласием:</strong> Пользователь может отозвать согласие на обработку ПД
              командой <code>/revoke_consent</code> и запросить удаление аккаунта командой
              <code>/delete_account</code> в боте @LeadyCRM_bot.
              Отзыв согласия не имеет обратной силы (152-ФЗ ст.9 ч.2) — данные, обработанные до отзыва,
              сохраняются до окончания срока хранения.
            </p>

            <h2 className="text-lg font-headline font-bold text-text-primary">8. Реквизиты Оператора</h2>
            <p>Самозанятый Чеголин Алексей Михайлович</p>
            <p>ИНН: 502714865303</p>
            <p>Email: support@leadycrm.ru</p>
            <p>Telegram: @LeadySupport</p>

            <h2 className="text-lg font-headline font-bold text-text-primary">9. Заключительные положения</h2>
            <p>
              Все споры решаются путём переговоров. При недостижении согласия — в соответствии
              с законодательством РФ по месту нахождения Оператора.
            </p>
            <p>
              Сервис ориентирован исключительно на резидентов РФ и СНГ.
              Действие Регламента GDPR (EU) 2016/679 на настоящий сервис не распространяется.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
