"use client";
import { useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/Icon";

const TOKEN_PATTERN = /^\d{9,12}:[\w-]{20,50}$/;
const UUID_PATTERN = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
const BOT_TELEGRAM_LINK = "https://t.me/Leady_bot";
const BOT_FATHER_LINK = "https://t.me/BotFather";

function ActivateForm() {
  const searchParams = useSearchParams();
  const initialCompanyId = searchParams.get("company_id") || "";

  const [token, setToken] = useState("");
  const [companyId, setCompanyId] = useState(initialCompanyId);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    initialCompanyId ? "idle" : "idle"
  );
  const [validationErrors, setValidationErrors] = useState<{ token?: string; companyId?: string }>({});
  const [result, setResult] = useState<{ bot_username?: string; message?: string } | null>(null);

  const isTokenValid = useMemo(() => TOKEN_PATTERN.test(token.trim()), [token]);
  const isCompanyIdValid = useMemo(() => UUID_PATTERN.test(companyId.trim()), [companyId]);

  const validate = (): boolean => {
    const errors: { token?: string; companyId?: string } = {};

    if (!companyId.trim()) {
      errors.companyId = "Введите ID компании.";
    } else if (!UUID_PATTERN.test(companyId.trim())) {
      errors.companyId = "Неверный формат ID компании.";
    }

    if (!token.trim()) {
      errors.token = "Введите токен бота.";
    } else if (!TOKEN_PATTERN.test(token.trim())) {
      errors.token = "Неверный формат токена. Убедитесь, что скопировали его целиком из @BotFather.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus("loading");
    setResult(null);

    try {
      const res = await fetch("/api/bots/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim(), company_id: companyId.trim() }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setResult(data);
      } else {
        setStatus("error");
        setResult({ message: data.detail || data.message || "Ошибка активации бота." });
      }
    } catch {
      setStatus("error");
      setResult({ message: "Сервер временно недоступен. Попробуйте позже или напишите в поддержку." });
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setResult(null);
    setValidationErrors({});
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-xl mx-auto">
        <Link href="/" className="text-primary hover:underline text-sm mb-8 inline-flex items-center gap-1">
          <Icon name="arrow_forward" size={14} className="rotate-180" /> На главную
        </Link>

        <h1 className="text-4xl font-headline font-bold mb-4">Активация бота</h1>
        <p className="text-text-secondary mb-8">
          Привяжите вашего Telegram-бота к компании. Токен можно получить через @BotFather.
        </p>

        <div className="glass-card rounded-2xl p-8 space-y-6">
          {status === "success" ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-tertiary/20 flex items-center justify-center mx-auto">
                <Icon name="check_circle" size={32} className="text-tertiary" />
              </div>
              <h2 className="text-xl font-headline font-bold text-text-primary">Бот активирован!</h2>
              {result?.bot_username && (
                <p className="text-text-secondary">@{result.bot_username}</p>
              )}
              <p className="text-text-secondary text-sm">{result?.message || "Бот готов к работе."}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={BOT_TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-6 py-3 rounded-xl font-headline font-bold text-sm hover:scale-105 transition-transform glow-button"
                >
                  Перейти к боту
                </a>
                <Link
                  href="/how-it-works"
                  className="border border-white/20 text-text-primary px-6 py-3 rounded-xl font-headline font-bold text-sm hover:bg-white/5 transition-colors"
                >
                  Как работать в боте
                </Link>
              </div>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleActivate} noValidate>
              <div>
                <label className="block text-sm font-headline font-bold text-text-primary mb-2">
                  ID компании
                </label>
                <input
                  type="text"
                  value={companyId}
                  onChange={(e) => {
                    setCompanyId(e.target.value);
                    if (validationErrors.companyId) setValidationErrors((prev) => ({ ...prev, companyId: undefined }));
                  }}
                  placeholder="00000000-0000-0000-0000-000000000000"
                  className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary font-mono text-sm focus:outline-none focus:ring-1 transition-all ${validationErrors.companyId ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : "border-white/10 focus:border-primary/50 focus:ring-primary/20"}`}
                />
                {validationErrors.companyId && <p className="mt-1.5 text-xs text-red-400">{validationErrors.companyId}</p>}
              </div>

              <div>
                <label className="block text-sm font-headline font-bold text-text-primary mb-2">
                  Токен бота
                </label>
                <input
                  type="password"
                  value={token}
                  onChange={(e) => {
                    setToken(e.target.value);
                    if (validationErrors.token) setValidationErrors((prev) => ({ ...prev, token: undefined }));
                  }}
                  placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
                  className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary font-mono text-sm focus:outline-none focus:ring-1 transition-all ${validationErrors.token ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : "border-white/10 focus:border-primary/50 focus:ring-primary/20"}`}
                />
                {validationErrors.token && <p className="mt-1.5 text-xs text-red-400">{validationErrors.token}</p>}
              </div>

              {status === "error" && result?.message && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3">
                  <p className="text-red-400 text-sm">{result.message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-primary text-white px-8 py-3.5 rounded-xl font-headline font-bold text-sm uppercase tracking-wider hover:scale-105 active:scale-95 transition-transform glow-button disabled:opacity-60 disabled:scale-100"
              >
                {status === "loading" ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Активация...
                  </span>
                ) : "Активировать бота"}
              </button>

              {token || companyId ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full text-center text-text-secondary hover:text-text-primary text-sm transition-colors"
                >
                  Очистить форму
                </button>
              ) : null}
            </form>
          )}

          <div className="border-t border-white/5 pt-4 flex flex-wrap gap-x-6 gap-y-2">
            <p className="text-text-secondary text-xs leading-relaxed">
              Нет бота?{" "}
              <a href={BOT_FATHER_LINK} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Создать в @BotFather
              </a>
            </p>
            <p className="text-text-secondary text-xs leading-relaxed">
              Инструкция:{" "}
              <a href="/how-it-works" className="text-primary hover:underline">
                как создать и активировать бота
              </a>
            </p>
            <p className="text-text-secondary text-xs leading-relaxed">
              Вопросы?{" "}
              <a href="mailto:support@leadycrm.ru" className="text-primary hover:underline">
                support@leadycrm.ru
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ActivatePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen pt-24 pb-16 px-6">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto" />
        </div>
      </main>
    }>
      <ActivateForm />
    </Suspense>
  );
}
