import { useState } from "react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import PeriodSegment from "../components/ui/PeriodSegment";
import AttendanceSummary from "../components/attendance/AttendanceSummary";
import StreakCard from "../components/attendance/StreakCard";
import MonthCalendar from "../components/attendance/MonthCalendar";
import LessonRows from "../components/attendance/LessonRows";
import MonthBars from "../components/attendance/MonthBars";
import { PERIODS, useAttendanceData } from "../hooks/useAttendanceData";

// How often the child is in class, then which days, then what happened on each
// one — and under every lesson, when they actually came through the gate.
export default function PortalAttendance() {
  const [period, setPeriod] = useState("month");
  const [group, setGroup] = useState(null);
  const attendance = useAttendanceData(period);

  return (
    <PageShell>
      <PageTitle title="Davomat" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        <PeriodSegment periods={PERIODS} value={period} onChange={setPeriod} />

        <AttendanceSummary summary={attendance.summary} loading={attendance.loading} />

        <StreakCard current={attendance.streak.current} best={attendance.streak.best} />

        <MonthCalendar
          cursor={attendance.cursor}
          days={attendance.thread}
          monthLabel={attendance.monthLabel}
          canGoForward={attendance.canGoForward}
          onBack={attendance.goBack}
          onForward={attendance.goForward}
        />

        <LessonRows
          rows={attendance.rows}
          groups={attendance.groups}
          filter={group}
          onFilter={setGroup}
        />

        <MonthBars months={attendance.months} />
      </div>
    </PageShell>
  );
}
