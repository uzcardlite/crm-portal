import { useCallback, useMemo, useState } from "react";
import { Building2, LogOut, Phone, UserRound, UsersRound } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import PageTitle from "../components/ui/PageTitle";
import Row from "../components/ui/Row";
import SectionHeader from "../components/ui/SectionHeader";
import Sheet from "../components/ui/Sheet";
import Skeleton from "../components/ui/Skeleton";
import ThemeToggle from "../components/ui/ThemeToggle";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalSchedule } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { EMPTY_VALUE } from "../utils/format";
import { cn } from "../utils/cn";

export default function PortalProfile() {
  const { students, activeStudentId, activeStudent, selectStudent, phone, logout } =
    usePortalAuth();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const enabled = Boolean(activeStudentId);
  const loadSchedule = useCallback(() => getPortalSchedule(activeStudentId), [activeStudentId]);
  const schedule = usePortalResource(loadSchedule, enabled);

  const items = useMemo(() => schedule.data ?? [], [schedule.data]);

  return (
    <PageShell>
      <PageTitle title="Profil" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        <Card>
          <Row icon={Phone} tone="bg-tint-mint text-teal" note="Telefon" title={phone || EMPTY_VALUE} />
          <Row
            icon={Building2}
            tone="bg-tint-sky text-sky"
            note="Markaz"
            title={activeStudent?.tenant_name || EMPTY_VALUE}
          />
        </Card>

        {students.length > 1 && (
          <Card>
            <SectionHeader title="Farzandlarim" />
            <div className="mt-3 flex flex-col gap-2">
              {students.map((student) => {
                const active = String(student.id) === String(activeStudentId);
                return (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => selectStudent(student.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-colors",
                      active ? "border-brand bg-brand-soft" : "border-transparent bg-surface-sunken",
                    )}
                  >
                    <Avatar size="md" src={student.photo_url} alt={student.full_name} />
                    <b
                      className={cn(
                        "min-w-0 flex-1 truncate font-display text-[16px] font-semibold",
                        active ? "text-brand" : "text-ink",
                      )}
                    >
                      {student.full_name}
                    </b>
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        <Card>
          <SectionHeader title="Guruhlar" />
          {schedule.error ? (
            <PortalErrorState onRetry={schedule.reload} />
          ) : schedule.loading ? (
            <Skeleton className="mt-3 h-24" />
          ) : items.length === 0 ? (
            <p className="mt-2 text-[15px] text-ink-faint">{EMPTY_VALUE}</p>
          ) : (
            <div className="mt-1">
              {items.map((item) => (
                <Row
                  key={item.group_id}
                  icon={item.teacher_name ? UserRound : UsersRound}
                  tone="bg-tint-lilac text-ink"
                  note={item.teacher_name}
                  title={item.group_name}
                />
              ))}
            </div>
          )}
        </Card>

        <Card padding="px-2 py-2">
          <ThemeToggle />
        </Card>

        <Button
          variant="secondary"
          size="lg"
          className="w-full !bg-tint-rose !text-rose"
          onClick={() => setConfirmOpen(true)}
        >
          <LogOut size={18} />
          Chiqish
        </Button>
      </div>

      <Sheet open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <h2 className="text-center font-display text-[21px] font-semibold text-ink">Chiqasizmi?</h2>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <Button variant="secondary" size="lg" onClick={() => setConfirmOpen(false)}>
            Yo'q
          </Button>
          <Button variant="danger" size="lg" onClick={logout}>
            Chiqish
          </Button>
        </div>
      </Sheet>
    </PageShell>
  );
}
