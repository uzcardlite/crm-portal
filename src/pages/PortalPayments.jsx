import { useCallback, useMemo } from "react";
import { Wallet } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalPayments } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import cardImage from "../assets/3d/fin-karta.webp";
import cashImage from "../assets/3d/fin-naqd.webp";
import debtImage from "../assets/3d/qarz.webp";
import walletImage from "../assets/3d/tushum.webp";
import { cn } from "../utils/cn";
import { formatDayMonth, formatMonth, groupThousands, MONTH_NAMES } from "../utils/format";

const METHOD = {
  cash: "Naqd",
  card: "Karta",
  transfer: "O'tkazma",
  click: "Click",
  payme: "Payme",
};

// "Dekabr"; the year only when it is not this one.
function monthTitle(value) {
  if (!value) return "To'lov";
  const label = formatMonth(value);
  return label.endsWith(` ${new Date().getFullYear()}`) ? label.slice(0, -5) : label;
}

function StatusCard({ debt }) {
  const owed = Boolean(debt?.has_debt);
  return (
    <section
      className={cn(
        "relative flex min-h-[148px] flex-col overflow-hidden rounded-[26px] p-5",
        owed ? "bg-tint-peach" : "bg-tint-mint",
      )}
    >
      <span className="text-[15px] font-medium text-ink-soft">
        {owed ? "Qarz" : MONTH_NAMES[new Date().getMonth()]}
      </span>
      <b className="mt-auto font-display text-[36px] font-semibold leading-none text-ink">
        {owed ? groupThousands(debt.amount) : "To'langan"}
        {owed && <small className="ml-1.5 text-[17px] font-medium text-ink-soft">so'm</small>}
      </b>
      <img
        src={owed ? debtImage : walletImage}
        alt=""
        className="absolute right-4 top-4 h-[84px] w-[84px] object-contain"
      />
    </section>
  );
}

// Whether anything is owed, then what has been paid. The status is answered
// before the history, because that is the only question most parents open this
// screen with.
export default function PortalPayments() {
  const { activeStudentId } = usePortalAuth();
  const load = useCallback(() => getPortalPayments(activeStudentId), [activeStudentId]);
  const payments = usePortalResource(load, Boolean(activeStudentId));

  const history = useMemo(
    () =>
      [...(payments.data?.history ?? [])].sort((a, b) =>
        String(b.payment_date).localeCompare(String(a.payment_date)),
      ),
    [payments.data],
  );

  return (
    <PageShell>
      <PageTitle title="To'lovlar" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {payments.loading ? (
          <>
            <Skeleton className="h-[148px] rounded-[26px]" />
            <Skeleton className="h-56 rounded-card" />
          </>
        ) : payments.error ? (
          <PortalErrorState size="md" title="To'lovlarni yuklab bo'lmadi" onRetry={payments.reload} />
        ) : (
          <>
            <StatusCard debt={payments.data?.debt} />

            <Card>
              <SectionHeader title="Tarix" aside={history.length > 0 ? history.length : null} />

              {history.length === 0 ? (
                <EmptyState icon={Wallet} text="Hali to'lov yo'q" />
              ) : (
                <div className="mt-1.5">
                  {history.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0"
                    >
                      <span className="grid h-12 w-12 flex-none place-items-center rounded-btn bg-surface-sunken">
                        <img
                          src={payment.method === "cash" ? cashImage : cardImage}
                          alt=""
                          className="h-9 w-9 object-contain"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <b className="block truncate text-[15px] font-medium text-ink">
                          {monthTitle(payment.month_for)}
                        </b>
                        <span className="block truncate text-[13px] text-ink-faint">
                          {formatDayMonth(payment.payment_date)}
                          {payment.method ? ` · ${METHOD[payment.method] || payment.method}` : ""}
                        </span>
                      </span>
                      <span className="flex-none font-display text-[17px] font-semibold text-ink">
                        {groupThousands(payment.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </>
        )}
      </div>
    </PageShell>
  );
}
