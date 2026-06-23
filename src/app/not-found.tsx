import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-6">
        <div className="text-8xl font-headline font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          404
        </div>
        <h1 className="text-2xl font-headline font-bold text-text-primary">
          Страница не найдена
        </h1>
        <p className="text-text-secondary max-w-md">
          Возможно, страница была перемещена или вы перешли по неверной ссылке.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-headline font-bold text-sm hover:scale-105 transition-transform glow-button"
        >
          <Icon name="arrow_forward" size={16} className="rotate-180" />
          На главную
        </Link>
      </div>
    </main>
  );
}
