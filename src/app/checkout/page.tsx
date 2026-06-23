"use client";
import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/Icon";
import { tariffById, tariffs, type TariffId } from "@/content/tariffs";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://leadycrm.ru/api";

type CheckoutStep = "select" | "form" | "loading" | "error";

const isTariffId = (value: string | null): value is TariffId => value === "base" || value === "pro";

function CheckoutForm() {
  const searchParams = useSearchParams();
  const tariffParam = searchParams.get("tariff");
  const initialTariff = isTariffId(tariffParam) ? tariffParam : null;
  const [step, setStep] = useState<CheckoutStep>(initialTariff ? "form" : "select");
  const [tariffId, setTariffId] = useState<TariffId | null>(initialTariff);
  const [companyName, setCompanyName] = useState("");
  const [error, setError] = useState("");
  const [validationError, setValidationError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedTariff = useMemo(() => (tariffId ? tariffById[tariffId] : null), [tariffId]);

  const handleSelectTariff = (id: TariffId) => {
    setTariffId(id);
    setError("");
    setValidationError("");
    setStep("form");
  };

  const handleBackToSelect = () => {
    setStep("select");
    setError("");
    setValidationError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const normalizedCompanyName = companyName.trim();

    if (!selectedTariff) {
      setStep("error");
      setError("Сначала выберите тариф.");
      return;
    }

    if (normalizedCompanyName.length < 2) {
      setValidationError("Введите название компании не короче 2 символов.");
      return;
    }

    setValidationError("");
    setIsSubmitting(true);
    setStep("loading");
    setError("");

    try {
      const companyRes = await fetch(`${API_BASE}/companies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: normalizedCompanyName, tariff: selectedTariff.id }),
      });

      if (!companyRes.ok) {
        const message = await extractErrorMessage(companyRes, "Не удалось создать компанию. Попробуйте ещё раз.");
        throw new Error(message);
      }

      const company = await companyRes.json();

      const paymentRes = await fetch(`${API_BASE}/billing/pay`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_id: company.id,
          tariff: selectedTariff.id,
          amount: selectedTariff.price,
          return_url: `${window.location.origin}/activate?company_id=${encodeURIComponent(company.id)}`,
        }),
      });

      if (!paymentRes.ok) {
        const message = await extractErrorMessage(paymentRes, "Не удалось создать платёж. Попробуйте ещё раз.");
        throw new Error(message);
      }

      const payment = await paymentRes.json();

      if (!payment?.confirmation_url) {
        throw new Error("Сервис оплаты вернул некорректный ответ.");
      }

      window.location.href = payment.confirmation_url;
    } catch (err) {
      setStep("error");
      setError(err instanceof Error ? err.message : "Что-то пошло не так");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-xl mx-auto">
        <Link href="/#pricing" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">
          <Icon name="arrow_forward" size={14} className="rotate-180" /> К тарифам
        </Link>

        <h1 className="text-3xl sm:text-4xl font-headline font-bold mb-4">Оформление подписки</h1>
        <p className="text-text-secondary mb-8">Оплата через YooKassa. После оплаты вы сразу попадёте на активацию бота.</p>

        {step === "select" && (
          <div className="space-y-4">
            <h2 className="text-lg font-headline font-bold text-text-primary">Выберите тариф</h2>
            {tariffs.map((tariff) => (
              <button
                key={tariff.id}
                type="button"
                onClick={() => handleSelectTariff(tariff.id)}
                className={`w-full text-left glass-card rounded-xl p-6 hover:bg-white/[0.06] hover:border-primary/30 transition-all ${tariff.popular ? "border-primary/20" : ""}`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg font-headline font-bold text-text-primary">{tariff.name}</h3>
                    <p className="text-text-secondary text-sm mt-1">{tariff.shortDescription}</p>
                  </div>
                  <span className="text-2xl font-headline font-bold text-text-primary whitespace-nowrap">
                    {tariff.priceLabel} <span className="text-sm text-text-secondary">₽</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === "form" && selectedTariff && (
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <button type="button" onClick={handleBackToSelect} className="text-text-secondary hover:text-text-primary">
                <Icon name="arrow_forward" size={16} className="rotate-180" />
              </button>
              <h2 className="text-lg font-headline font-bold text-text-primary">
                {selectedTariff.name} — {selectedTariff.priceLabel} ₽/мес
              </h2>
            </div>

            <div className="mb-6 rounded-xl border border-primary/10 bg-primary/5 px-4 py-3 text-sm text-text-secondary space-y-1">
              <p className="text-text-primary font-headline font-bold">Что входит:</p>
              <p>{selectedTariff.managersLabel}</p>
              <p>{selectedTariff.leadsLabel}</p>
              {selectedTariff.trialLabel && <p>{selectedTariff.trialLabel}</p>}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-headline font-bold text-text-primary mb-2">Название компании</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => {
                    setCompanyName(e.target.value);
                    if (validationError) setValidationError("");
                  }}
                  placeholder='ООО "Ромашка"'
                  required
                  minLength={2}
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-text-primary text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                />
                {validationError && <p className="mt-2 text-sm text-red-400">{validationError}</p>}
              </div>

              <p className="text-xs text-text-secondary leading-relaxed">
                Нажимая кнопку, вы переходите к оплате тарифа {selectedTariff.name.toLowerCase()} и соглашаетесь с{" "}
                <Link href="/offer" className="text-primary hover:underline">публичной офертой</Link> и{" "}
                <Link href="/privacy" className="text-primary hover:underline">политикой конфиденциальности</Link>.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white px-8 py-3.5 rounded-xl font-headline font-bold text-sm uppercase tracking-wider hover:scale-105 active:scale-95 transition-transform glow-button disabled:opacity-60 disabled:scale-100"
              >
                {isSubmitting ? "Создаём платёж..." : selectedTariff.checkoutCta}
              </button>
            </form>
          </div>
        )}

        {step === "loading" && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
            <p className="text-text-secondary">Создаём компанию и платёж...</p>
          </div>
        )}

        {step === "error" && (
          <div className="glass-card rounded-2xl p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
              <span className="text-2xl">!</span>
            </div>
            <h2 className="text-lg font-headline font-bold text-text-primary">Не удалось продолжить оплату</h2>
            <p className="text-text-secondary text-sm">{error}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => setStep(selectedTariff ? "form" : "select")}
                className="bg-primary text-white px-6 py-2.5 rounded-xl font-headline font-bold text-sm hover:scale-105 transition-transform"
              >
                Попробовать снова
              </button>
              <button
                type="button"
                onClick={handleBackToSelect}
                className="border border-white/10 text-text-primary px-6 py-2.5 rounded-xl font-headline font-bold text-sm hover:bg-white/5 transition-colors"
              >
                Выбрать другой тариф
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

async function extractErrorMessage(response: Response, fallback: string) {
  try {
    const data = await response.json();
    if (typeof data?.detail === "string") return data.detail;
    if (typeof data?.message === "string") return data.message;
  } catch {
    // ignore parse errors
  }

  return fallback;
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto" />
          </div>
        </main>
      }
    >
      <CheckoutForm />
    </Suspense>
  );
}
