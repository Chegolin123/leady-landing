import Link from "next/link";
import { checkoutHref } from "@/content/marketing";
import { tariffs } from "@/content/tariffs";

export default function AutoservicePage() {
  const base = tariffs[0];
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">← На главную</Link>
        <h1 className="text-4xl font-headline font-bold mb-4">
          CRM для{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">автосервиса</span>
        </h1>
        <p className="text-text-secondary text-lg mb-10 max-w-xl">
          Заявки с сайта и Telegram — в одной воронке. От диагностики до выдачи авто.
        </p>
        <div className="glass-card rounded-2xl p-8 space-y-4 text-text-secondary text-sm">
          <p><b>Автосервисы теряют 30% заявок</b> из-за разрозненных каналов: звонки, WhatsApp, Telegram, сайт.</p>
          <p>Leady объединяет все заявки в одну ленту. Каждая → сделка со статусом:</p>
          <p className="text-text-primary"><code>Заявка → Диагностика → Согласование → В работе → Готово → Выдано</code></p>
          <p>Владелец видит: сколько машин в работе, какой мастер загружен, средний чек, выручка за месяц.</p>
        </div>
        <div className="text-center mt-10">
          <a href={checkoutHref()}
             className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-headline font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform glow-button">
            {base.cta}
          </a>
        </div>
      </div>
    </main>
  );
}
