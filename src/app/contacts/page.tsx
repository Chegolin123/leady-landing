import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function ContactsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">
          <Icon name="arrow_forward" size={14} className="rotate-180" /> На главную
        </Link>

        <h1 className="text-4xl font-headline font-bold mb-8">Контакты</h1>

        <div className="glass-card rounded-2xl p-8 space-y-6">
          <div>
            <h2 className="text-lg font-headline font-bold text-text-primary mb-2">Реквизиты</h2>
            <p className="text-text-secondary">Самозанятый Чеголин Алексей Михайлович</p>
            <p className="text-text-secondary">ИНН 502714865303</p>
          </div>

          <div className="border-t border-white/5 pt-6">
            <h2 className="text-lg font-headline font-bold text-text-primary mb-2">Связь</h2>
            <p className="text-text-secondary">
              Email:{" "}
              <a href="mailto:support@leadycrm.ru" className="text-primary hover:underline">
                support@leadycrm.ru
              </a>
            </p>
            <p className="text-text-secondary">
              Telegram:{" "}
              <a href="https://t.me/LeadySupport" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                @LeadySupport
              </a>
            </p>
          </div>

          <div className="border-t border-white/5 pt-6">
            <h2 className="text-lg font-headline font-bold text-text-primary mb-2">Для счетов (B2B)</h2>
            <p className="text-text-secondary">
              Email:{" "}
              <a href="mailto:billing@leadycrm.ru" className="text-primary hover:underline">
                billing@leadycrm.ru
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
