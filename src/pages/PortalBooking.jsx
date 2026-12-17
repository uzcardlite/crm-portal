import { useCallback, useMemo, useState } from "react";
import { CalendarClock } from "lucide-react";
import Button from "../components/ui/Button";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Pill from "../components/ui/Pill";
import Row from "../components/ui/Row";
import SectionHeader from "../components/ui/SectionHeader";
import Sheet from "../components/ui/Sheet";
import Skeleton from "../components/ui/Skeleton";
import { toast } from "../components/ui/Toast";
import PortalErrorState from "../components/portal/PortalErrorState";
import {
  cancelPortalBooking,
  createPortalBooking,
  getPortalBookings,
  getPortalBookingSlots,
} from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { BOOKING_STATUS } from "../constants/portal";
import { getErrorMessage } from "../utils/apiError";
import { formatClock, formatDay } from "../utils/format";

function slotRange(item) {
  return `${formatClock(item.start_time)} – ${formatClock(item.end_time)}`;
}

export default function PortalBooking() {
  const { activeStudentId } = usePortalAuth();
  const enabled = Boolean(activeStudentId);

  const loadSlots = useCallback(() => getPortalBookingSlots(activeStudentId), [activeStudentId]);
  const loadBookings = useCallback(() => getPortalBookings(activeStudentId), [activeStudentId]);
  const slots = usePortalResource(loadSlots, enabled);
  const bookings = usePortalResource(loadBookings, enabled);

  const [selectedSlot, setSelectedSlot] = useState(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [cancellingId, setCancellingId] = useState(null);

  const availableSlots = useMemo(() => slots.data ?? [], [slots.data]);
  const myBookings = useMemo(() => bookings.data ?? [], [bookings.data]);

  const openBooking = (slot) => {
    setSelectedSlot(slot);
    setNote("");
  };

  const confirmBooking = () => {
    if (!selectedSlot || submitting) return;
    setSubmitting(true);
    createPortalBooking(selectedSlot.id, activeStudentId, note)
      .then(() => {
        toast.success("Konsultatsiya band qilindi");
        setSelectedSlot(null);
        slots.reload();
        bookings.reload();
      })
      .catch((error) => toast.error(getErrorMessage(error)))
      .finally(() => setSubmitting(false));
  };

  const handleCancel = (bookingId) => {
    setCancellingId(bookingId);
    cancelPortalBooking(bookingId)
      .then(() => {
        toast.success("Bandlov bekor qilindi");
        bookings.reload();
      })
      .catch((error) => toast.error(getErrorMessage(error)))
      .finally(() => setCancellingId(null));
  };

  return (
    <PageShell>
      <PageTitle title="Uchrashuv" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {(bookings.loading || bookings.error || myBookings.length > 0) && (
          <Card>
            <SectionHeader title="Band qilingan" />
            {bookings.loading ? (
              <Skeleton className="mt-3 h-14" />
            ) : bookings.error ? (
              <PortalErrorState onRetry={bookings.reload} />
            ) : (
              <div className="mt-1">
                {myBookings.map((booking) => {
                  const status = BOOKING_STATUS[booking.status] ?? BOOKING_STATUS.pending;
                  return (
                    <div key={booking.id} className="border-t border-line py-3 first:border-t-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span className="min-w-0 flex-1">
                          <b className="block text-[16px] font-medium text-ink">{formatDay(booking.date)}</b>
                          <span className="block text-[14px] text-ink-faint tnum">{slotRange(booking)}</span>
                        </span>
                        <Pill tone={status.tone}>{status.label}</Pill>
                      </div>
                      {booking.note && (
                        <p className="mt-1 truncate text-[14px] text-ink-soft">{booking.note}</p>
                      )}
                      {booking.status !== "cancelled" && (
                        <button
                          type="button"
                          disabled={cancellingId === booking.id}
                          onClick={() => handleCancel(booking.id)}
                          className="mt-1 h-8 text-[14px] font-semibold text-rose disabled:opacity-50"
                        >
                          Bekor qilish
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        )}

        <Card>
          <SectionHeader title="Bo'sh vaqtlar" />
          {slots.loading ? (
            <Skeleton className="mt-3 h-40" />
          ) : slots.error ? (
            <PortalErrorState onRetry={slots.reload} />
          ) : availableSlots.length === 0 ? (
            <EmptyState icon={CalendarClock} text="Hozircha bo'sh vaqt yo'q" />
          ) : (
            <div className="mt-1">
              {availableSlots.map((slot) => (
                <Row
                  key={slot.id}
                  icon={CalendarClock}
                  tone="bg-brand-soft text-brand"
                  note={formatDay(slot.date)}
                  title={slotRange(slot)}
                >
                  <Button size="sm" onClick={() => openBooking(slot)}>
                    Band qilish
                  </Button>
                </Row>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Sheet open={Boolean(selectedSlot)} onClose={() => setSelectedSlot(null)}>
        {selectedSlot && (
          <>
            <h2 className="font-display text-[21px] font-semibold text-ink">
              {formatDay(selectedSlot.date)}, {slotRange(selectedSlot)}
            </h2>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Mavzu"
              aria-label="Izoh (ixtiyoriy)"
              className="mt-4 w-full resize-none rounded-2xl bg-surface-sunken px-4 py-3 text-[16px] text-ink outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-brand"
            />
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setSelectedSlot(null)}
                disabled={submitting}
              >
                Bekor qilish
              </Button>
              <Button size="lg" onClick={confirmBooking} disabled={submitting}>
                Tasdiqlash
              </Button>
            </div>
          </>
        )}
      </Sheet>
    </PageShell>
  );
}
