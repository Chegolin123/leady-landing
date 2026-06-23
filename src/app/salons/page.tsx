import Link from "next/link";
import { checkoutHref } from "@/content/marketing";
import { tariffs } from "@/content/tariffs";

export default function SalonsPage() {
  const base = tariffs[0];
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">
          ← На главную
        </Link>

        <h1 className="text-4xl font-headline font-bold mb-4">
          CRM для{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            салона красоты
          </span>
        </h1>
        <p className="text-text-secondary text-lg mb-10 max-w-xl">
          Управляйте записями, клиентами и сделками прямо в Telegram. Без установки, без Excel.
        </p>

        <div className="glass-card rounded-2xl p-8 space-y-6">
          <h2 className="text-xl font-headline font-bold text-text-primary">Почему салоны выбирают Leady</h2>
          <ul className="space-y-4 text-text-secondary text-sm">
            <li className="flex gap-3">
              <span className="text-tertiary font-bold">01</span>
              <span><b>Клиент пишет в WhatsApp/Telegram</b> — бот автоматически создаёт карточку. Имя, телефон, услуга.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-tertiary font-bold">02</span>
              <span><b>Мастер видит запись</b> — статус «Новая» → «Подтверждена» → «Выполнена». Всё в одном окне.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-tertiary font-bold">03</span>
              <span><b>Владелец видит выручку</b> — воронка: сколько записей, сколько выполнено, средний чек.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-tertiary font-bold">04</span>
              <span><b>Напоминания клиентам</b> — бот пришлёт уведомление за день до записи. Меньше неявок.</span>
            </li>
          </ul>
        </div>

        <div className="text-center mt-10">
          <a
            href={checkoutHref()}
            className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-headline font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform glow-button"
          >
            {base.cta}
          </a>
          <p className="text-text-secondary text-xs mt-4">{base.price} руб/мес. {base.highlight}.</p>
        </div>
      </div>
    </main>
  );
}
