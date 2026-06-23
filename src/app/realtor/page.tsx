import Link from "next/link";
import { checkoutHref } from "@/content/marketing";
import { tariffs } from "@/content/tariffs";

export default function RealtorPage() {
  const base = tariffs[0];
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">← На главную</Link>
        <h1 className="text-4xl font-headline font-bold mb-4">
          CRM для{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">агентства недвижимости</span>
        </h1>
        <p className="text-text-secondary text-lg mb-10 max-w-xl">
          Объекты, клиенты, показы, сделки — всё в одном боте. Для риелторов и агентств.
        </p>
        <div className="glass-card rounded-2xl p-8 space-y-4 text-text-secondary text-sm">
          <p><b>Сделка с недвижимостью длится 3-6 месяцев.</b> За это время легко забыть, кто какой объект смотрел.</p>
          <p>Leady хранит историю по каждому клиенту:</p>
          <p className="text-text-primary"><code>Знакомство → Подбор → Показ → Торг → Аванс → Сделка</code></p>
          <p>Риелтор видит свою воронку. Руководитель — общую картину по всем агентам.</p>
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
