import { useState } from "react";
import PageShell from "../components/layout/PageShell";
import Hero from "../components/home/Hero";
import ReactionAlert from "../components/home/ReactionAlert";
import StatCards from "../components/home/StatCards";
import WeekStrip from "../components/home/WeekStrip";
import TodayTimeline from "../components/home/TodayTimeline";
import TeacherNote from "../components/home/TeacherNote";
import Friends from "../components/home/Friends";
import GroupRanking from "../components/home/GroupRanking";
import NextLesson from "../components/home/NextLesson";
import FriendSheet from "../components/home/FriendSheet";
import { useHomeData } from "../hooks/useHomeData";
import { useHiddenSections } from "../hooks/useHiddenSections";

// The order here is the order a parent asks their questions in: who is this,
// how are they doing, are they there today, what did the teacher say, who are
// they with, where do they stand, what is next.
export default function PortalHome() {
  const home = useHomeData();
  const [openFriend, setOpenFriend] = useState(null);
  const { hidden } = useHiddenSections();

  return (
    <PageShell>
      <ReactionAlert reaction={home.alertReaction} onDone={home.dismissAlert} />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        <Hero
          student={home.student}
          stars={home.stars}
          rank={home.rank}
          inCentre={home.inCentre}
          monthReactions={home.monthReactions}
          loading={home.loading}
        />

        <StatCards
          attendance={home.attendance}
          mastery={home.mastery}
          behaviour={home.behaviour}
          payment={home.payment}
          loading={home.loading}
          hidden={hidden}
        />

        {!hidden.has("attendance") && <WeekStrip days={home.attendance.days} />}

        <TodayTimeline events={home.timeline} />

        <TeacherNote note={home.teacherNote} />

        <Friends friends={home.friends} onOpen={setOpenFriend} />

        <GroupRanking groups={home.ranking} />

        {!hidden.has("schedule") && <NextLesson lesson={home.nextLesson} />}
      </div>

      <FriendSheet friend={openFriend} onClose={() => setOpenFriend(null)} />
    </PageShell>
  );
}
