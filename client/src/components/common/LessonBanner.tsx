import type { Lesson } from "../../types/attendance";

interface LessonBannerProps {
  lesson: Lesson | null;
}

export default function LessonBanner({ lesson }: LessonBannerProps) {
  if (!lesson) {
    return (
      <div className="rounded-md border border-white/40 px-12 py-3 text-sm text-white/90 md:text-base">
        No ongoing lesson
      </div>
    );
  }

  return (
    <div className="rounded-md bg-[#004A87] px-8 py-3 text-sm font-semibold text-white shadow-sm md:text-base">
      {lesson.name} <span className="mx-2 opacity-60">|</span>{" "}
      {lesson.timeRange}
    </div>
  );
}
