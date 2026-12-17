import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";
import LoadingScreen from "../components/ui/LoadingScreen";
import Logo from "../components/ui/Logo";
import Snow from "../components/ui/Snow";
import { toast } from "../components/ui/Toast";
import winterPhoto from "../assets/brand/kirish-qish.webp";
import { requestPortalCode, verifyPortalCode } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { getErrorMessage } from "../utils/apiError";
import { PHONE_PREFIX, normalizePhoneValue } from "../utils/phone";
import { isWinter } from "../utils/season";
import { cn } from "../utils/cn";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 60;

const FIELD_CLASS =
  "h-[60px] w-full rounded-2xl bg-surface px-5 font-medium text-ink shadow-card outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-brand tnum";
const SUBMIT_CLASS = "!h-[56px] w-full !rounded-2xl !text-[17px] shadow-brand";

const NOT_REGISTERED_MESSAGE =
  "Siz hali ro'yxatdan o'tmagansiz — Telegram bot orqali ro'yxatdan o'ting";

function formatCountdown(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function FieldError({ children }) {
  return <p className="mt-2 px-1 text-[14px] font-medium text-rose">{children}</p>;
}

function ButtonSpinner() {
  return (
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
  );
}

export default function PortalLogin() {
  const { isAuthenticated, loading, login, telegramAuthError, clearTelegramAuthError } =
    usePortalAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Surfaces the reason a Telegram Mini App auto-login could not sign the
  // parent in (e.g. not registered yet) once the fallback form appears.
  useEffect(() => {
    if (telegramAuthError) {
      toast.error(telegramAuthError);
      clearTelegramAuthError();
    }
  }, [telegramAuthError, clearTelegramAuthError]);

  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState(PHONE_PREFIX);
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  // Guards the auto-submit so one typed code is verified exactly once.
  const verifyingRef = useRef(false);

  const countingDown = cooldown > 0;
  useEffect(() => {
    if (!countingDown) return undefined;
    const timer = setInterval(() => {
      setCooldown((seconds) => (seconds <= 1 ? 0 : seconds - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [countingDown]);

  const sendCode = useCallback(
    async (targetPhone) => {
      if (submitting) return false;
      setSubmitting(true);
      try {
        await requestPortalCode(targetPhone);
        setCooldown(RESEND_SECONDS);
        toast.success("Tasdiqlash kodi Telegram botingizga yuborildi");
        return true;
      } catch (error) {
        const status = error?.response?.status;
        if (status === 404) {
          toast.error(NOT_REGISTERED_MESSAGE);
        } else {
          toast.error(getErrorMessage(error));
        }
        // The server is already counting a cooldown — mirror it locally so the
        // resend link cannot be hammered.
        if (status === 429) setCooldown(RESEND_SECONDS);
        return false;
      } finally {
        setSubmitting(false);
      }
    },
    [submitting],
  );

  async function handlePhoneSubmit(event) {
    event.preventDefault();
    if (phone.replace(PHONE_PREFIX, "").length < 9) {
      setErrors({ phone: "Telefon raqamini to'liq kiriting" });
      return;
    }
    setErrors({});
    const sent = await sendCode(phone.trim());
    if (sent) {
      setCode("");
      setStep("code");
    }
  }

  const submitCode = useCallback(
    async (value) => {
      if (verifyingRef.current) return;
      verifyingRef.current = true;
      setSubmitting(true);
      try {
        const tokens = await verifyPortalCode(phone.trim(), value);
        await login(tokens, phone.trim());
        const requestedPath = location.state?.from?.pathname;
        const destination =
          requestedPath && requestedPath !== "/login" ? requestedPath : "/";
        navigate(destination, { replace: true });
      } catch (error) {
        setCode("");
        if (error?.response?.status === 400) {
          setErrors({ code: "Kod noto'g'ri yoki muddati o'tgan" });
        } else {
          toast.error(getErrorMessage(error));
        }
      } finally {
        verifyingRef.current = false;
        setSubmitting(false);
      }
    },
    [phone, login, location.state, navigate],
  );

  // Auto-submit on the sixth digit — one less tap on a phone keyboard.
  useEffect(() => {
    if (step === "code" && code.length === CODE_LENGTH) {
      submitCode(code);
    }
  }, [code, step, submitCode]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // While a Mini App auto-login attempt is in flight, hide the form so the
  // parent never sees it flash before landing on the dashboard.
  if (loading) return <LoadingScreen />;

  const winter = isWinter();

  return (
    <div className="relative flex min-h-dvh flex-col items-center bg-bg">
      <div className="relative h-[46dvh] min-h-[300px] w-full overflow-hidden">
        {winter ? (
          <>
            <img
              src={winterPhoto}
              alt=""
              className="h-full w-full object-cover object-[46%_40%] dark:brightness-[.62]"
            />
            <Snow />
          </>
        ) : (
          <div className="grid h-full place-items-center bg-tint-sky">
            <Logo className="h-36 w-auto" />
          </div>
        )}
        <span className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-[5] -mt-4 w-full max-w-[400px] px-5 pb-8">
        <h1 className="text-center font-display text-[34px] font-semibold leading-none tracking-tight text-ink">
          Farzandim
        </h1>

        {step === "phone" ? (
          <form onSubmit={handlePhoneSubmit} className="mt-6 flex flex-col gap-3" noValidate>
            <div>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="+998901234567"
                value={phone}
                onChange={(event) => setPhone(normalizePhoneValue(event.target.value))}
                autoComplete="tel"
                aria-label="Telefon raqami"
                aria-invalid={errors.phone ? true : undefined}
                className={cn(FIELD_CLASS, "text-[19px]", errors.phone && "ring-2 ring-rose")}
              />
              {errors.phone && <FieldError>{errors.phone}</FieldError>}
            </div>

            {/* The cooldown from a previous send is still running when the
                user steps back to edit the phone — sending again would only
                come back as a 429. */}
            <Button type="submit" disabled={submitting || countingDown} className={SUBMIT_CLASS}>
              {submitting && <ButtonSpinner />}
              {countingDown && !submitting ? `Kod olish ${formatCountdown(cooldown)}` : "Kod olish"}
            </Button>

            <p className="text-center text-[14px] text-ink-faint">Kod Telegramga keladi</p>
          </form>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (code.length === CODE_LENGTH) submitCode(code);
            }}
            className="mt-6 flex flex-col gap-3"
            noValidate
          >
            <button
              type="button"
              aria-label="Raqamni o'zgartirish"
              onClick={() => {
                // The resend countdown deliberately keeps running.
                setStep("phone");
                setCode("");
                setErrors({});
              }}
              className="mx-auto flex h-10 items-center gap-2 rounded-btn px-3 text-[15px] font-medium text-ink-soft tnum"
            >
              <ArrowLeft size={17} strokeWidth={2.2} />
              {phone}
            </button>

            <div>
              <input
                name="code"
                value={code}
                onChange={(event) =>
                  setCode(event.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))
                }
                inputMode="numeric"
                maxLength={CODE_LENGTH}
                autoComplete="one-time-code"
                autoFocus
                placeholder="••••••"
                aria-label="Telegramga yuborilgan 6 xonali kod"
                aria-invalid={errors.code ? true : undefined}
                className={cn(
                  FIELD_CLASS,
                  "text-center font-display text-[28px] font-semibold tracking-[0.3em]",
                  errors.code && "ring-2 ring-rose",
                )}
              />
              {errors.code && <FieldError>{errors.code}</FieldError>}
            </div>

            <Button
              type="submit"
              disabled={submitting || code.length < CODE_LENGTH}
              className={SUBMIT_CLASS}
            >
              {submitting && <ButtonSpinner />}
              Kirish
            </Button>

            <button
              type="button"
              disabled={submitting || countingDown}
              onClick={() => sendCode(phone.trim())}
              className={cn(
                "h-10 text-center text-[15px] font-semibold tnum",
                countingDown ? "text-ink-faint" : "text-brand",
              )}
            >
              {countingDown ? `Qayta yuborish ${formatCountdown(cooldown)}` : "Qayta yuborish"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
