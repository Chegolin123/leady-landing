import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">
          <Icon name="arrow_forward" size={14} className="rotate-180" /> На главную
        </Link>

        <h1 className="text-4xl font-headline font-bold mb-8">Как получить услугу после оплаты</h1>

        <div className="glass-card rounded-2xl p-8 space-y-8">
          <p className="text-text-secondary leading-relaxed">
            После оплаты вы получите доступ к личному кабинету на leadycrm.ru.
            Для активации CRM-бота нужно ввести токен вашего Telegram-бота.
          </p>

          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Создайте бота через @BotFather",
                desc: "Откройте Telegram, найдите @BotFather и отправьте /newbot. Следуйте инструкции — 3 минуты. Получите токен вида 123456:ABCdef...",
              },
              {
                step: "2",
                title: "Введите токен на странице активации",
                desc: "Перейдите на leadycrm.ru/activate и вставьте токен. Система проверит его и привяжет бота к вашему аккаунту.",
              },
              {
                step: "3",
                title: "Бот активируется в течение 1 минуты",
                desc: "После проверки токена бот готов к работе. Все настройки применяются автоматически.",
              },
              {
                step: "4",
                title: "Пройдите настройку в боте",
                desc: "Откройте бота в Telegram, нажмите /start и пройдите короткий онбординг: название компании, тариф.",
              },
              {
                step: "5",
                title: "Пригласите менеджеров",
                desc: "Используйте /invite в боте — получите код, отправьте менеджерам. Они сразу увидят сделки компании.",
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-primary font-headline font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-text-primary mb-1">{s.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-6">
            <p className="text-text-secondary text-sm">
              Если возникли вопросы:{" "}
              <a href="mailto:support@leadycrm.ru" className="text-primary hover:underline">
                support@leadycrm.ru
              </a>
              {" "}или Telegram{" "}
              <a href="https://t.me/LeadySupport" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                @LeadySupport
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
