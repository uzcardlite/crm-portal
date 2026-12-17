// The one card that is about the future, so it alone is solid blue.
export default function NextLesson({ lesson }) {
  if (!lesson) return null;

  return (
    <section className="flex items-center gap-4 rounded-card bg-brand-grad px-[18px] py-4 text-white shadow-brand">
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-white/80">Keyingi dars</span>
        <b className="mt-0.5 block truncate font-display text-[19px] font-semibold">{lesson.title}</b>
      </span>
      <span className="flex-none rounded-btn bg-white px-3.5 py-2 font-display text-[17px] font-semibold text-brand tnum">
        {lesson.countdown}
      </span>
    </section>
  );
}
