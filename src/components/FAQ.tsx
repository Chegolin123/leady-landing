"use client";
import { motion } from "framer-motion";
import { Icon } from "@/components/Icon";
import { tariffs } from "@/content/tariffs";

const { basePrice, baseLeads, proPrice, baseTrial, proDiscount } = (() => {
  const base = tariffs[0];
  const pro = tariffs[1];
  return {
    basePrice: base.priceLabel,
    baseLeads: base.leadsLabel.replace("До ", "до ").replace(" в месяц", "/мес").replace("новых сделок", "сделок"),
    proPrice: pro.priceLabel,
    baseTrial: base.trialLabel || "1 неделя бесплатно на Базовом",
    proDiscount: pro.highlight || "Скидка 20% на первый месяц",
  };
})();

const faqs = [
  { cat: "Общие вопросы", q: "Что такое Leady?", a: "Leady — это CRM-система внутри Telegram. Каждая компания получает своего персонального бота с собственным названием, аватаркой и описанием. Менеджеры ведут сделки прямо в Telegram — без Excel и переключения между приложениями." },
  { q: "Чем Leady отличается от конкурентов?", a: "У каждого клиента — свой бот. Не общий на всех. Ваши клиенты видят бренд вашей компании, а не «какой-то CRM-бот». Плюс: 152-ФЗ, шифрование AES-256, сервер в РФ, поддержка внутри Telegram." },
  { q: "Кому подходит Leady?", a: "Малому бизнесу: салоны красоты, автосервисы, агентства, онлайн-школы, отделы продаж. Всем, кто принимает заявки в Telegram и хочет перестать терять их в чатах." },

  { cat: "Тарифы и оплата", q: "Сколько стоит?", a: `Базовый: ${basePrice} руб/мес (1 менеджер, до ${baseLeads} сделок/мес). Pro: ${proPrice} руб/мес (10 менеджеров, без лимита, кастомные статусы, YooKassa). ${baseTrial}. ${proDiscount}.` },
  { q: "Как оплатить?", a: "Через YooKassa: банковские карты, СБП (Система Быстрых Платежей). Чек приходит автоматически (54-ФЗ)." },
  { q: "Что будет, если не оплатить?", a: "Бот отключится через 15 минут после окончания подписки. Данные хранятся 90 дней. При повторной оплате всё восстановится." },
  { q: "Можно ли перейти с Базового на Pro?", a: "Да. Скидка 20% на первый месяц Pro при переходе с Базового." },

  { cat: "Технические вопросы", q: "Как создать бота?", a: "Через @BotFather за 3 минуты: откройте @BotFather → /newbot → введите название компании → придумайте username → загрузите аватар → скопируйте токен → вставьте в @LEADYCRM_bot → /activate." },
  { q: "Могу ли я поменять название или аватар бота?", a: "Да, в любой момент через @BotFather. Это бесплатно и не влияет на работу CRM. Бот сам обновит данные в течение часа." },
  { q: "Telegram заблокирован в РФ. Бот будет работать?", a: "Да. Бот работает через сервер в ЕС. Вашим клиентам VPN не нужен. Менеджерам рекомендуется использовать VPN для стабильной связи." },
  { q: "Где хранятся мои данные?", a: "На сервере в РФ (152-ФЗ). Данные зашифрованы (AES-256). Мы не передаём данные третьим лицам." },
  { q: "Как пригласить менеджера?", a: "Владелец компании нажимает /invite в боте → получает ссылку → отправляет менеджеру. Менеджер переходит по ссылке и автоматически попадает в бот компании." },

  { cat: "Безопасность", q: "Как вы защищаете мои данные?", a: "Сервер в РФ (152-ФЗ). Шифрование AES-256-GCM для токенов ботов. PostgreSQL Row-Level Security (изоляция данных между компаниями). Аудит всех действий. Все платёжные данные обрабатывает YooKassa (PCI DSS)." },
  { q: "Как отозвать согласие на обработку данных?", a: "Команда /revoke_consent в боте. Данные удаляются после окончания оплаченного периода (152-ФЗ ст.9 ч.2)." },
  { q: "Как полностью удалить аккаунт?", a: "Команда /delete_account в боте. Доступна после окончания подписки." },

  { cat: "Поддержка", q: "Как связаться с поддержкой?", a: "Прямо в боте: /help → FAQ → /ticket (обращение). График: 10:00–22:00 (МСК), Пн–Пт. Ответ в течение 24 часов." },
];

export function FAQ() {
  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-text-primary mb-4">
            Часто{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              спрашивают
            </span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {faqs.reduce((acc: { lastCat: string; els: any[] }, faq, i) => {
            const cat = (faq as { cat?: string }).cat;
            if (cat && cat !== acc.lastCat) {
              acc.els.push(
                <h3 key={`cat-${cat}`} className="text-sm font-headline font-bold uppercase tracking-wider text-primary/60 pt-2">
                  {cat}
                </h3>
              );
              acc.lastCat = cat;
            }
            acc.els.push(
              <motion.details
                key={faq.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 5) * 0.05 }}
                className="group glass-card rounded-xl hover:bg-white/[0.05] transition-all"
              >
                <summary className="px-6 py-4 cursor-pointer text-sm font-headline font-bold text-text-primary list-none flex items-center justify-between">
                  {faq.q}
                  <Icon name="add" size={20} className="text-primary/50 group-open:rotate-45 transition-transform" />
                </summary>
                <p className="px-6 pb-4 text-text-secondary text-sm leading-relaxed">{faq.a}</p>
              </motion.details>
            );
            return acc;
          }, { lastCat: "", els: [] }).els}
        </div>
      </div>
    </section>
  );
}
