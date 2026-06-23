import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full py-12 border-t border-white/5 bg-background">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto space-y-4 md:space-y-0">
        <Link href="/" className="flex items-center">
          <Image
            src="/logouzkoe.png"
            alt="Leady"
            width={128}
            height={40}
            className="h-10 sm:h-14 w-auto"
          />
        </Link>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-body text-xs text-text-secondary">
          <Link href="/offer" className="hover:text-tertiary transition-colors">
            Пользовательское соглашение
          </Link>
          <Link href="/privacy" className="hover:text-tertiary transition-colors">
            Политика ПД
          </Link>
          <Link href="/contacts" className="hover:text-tertiary transition-colors">
            Контакты
          </Link>
          <a href="mailto:support@leadycrm.ru" className="hover:text-tertiary transition-colors">
            support@leadycrm.ru
          </a>
          <a href="https://t.me/LeadySupport" target="_blank" rel="noopener noreferrer" className="hover:text-tertiary transition-colors">
            @LeadySupport
          </a>
        </div>
        <div className="font-body text-xs text-text-secondary text-center md:text-right">
          <p>Самозанятый Чеголин Алексей Михайлович, ИНН 502714865303</p>
          <p className="mt-1">© 2026 Leady. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
