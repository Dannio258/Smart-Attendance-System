import PageHeader from "../../../components/common/PageHeader";
import { useSchoolTime } from "../../../lib/schoolTime";
import { currentLesson } from "../../lessons/schedule";
import AttendanceTable from "../components/AttendanceTable";

export default function AttendancePage() {
  const { date, time } = useSchoolTime();
  const lesson = currentLesson(date, time);
  return (
    <>
      <PageHeader title="Class Attendance" date={date} />
      <section
        aria-live="polite"
        className="bg-background text-text-white mb-10 flex min-h-44 flex-col justify-center gap-3 rounded-xl p-7"
      >
        {lesson ? (
          <>
            <p className="text-text-muted text-sm">Room {lesson.room}</p>
            <h2 className="text-3xl font-bold">{lesson.name}</h2>
            <p>
              {lesson.group} · {lesson.timeRange}
            </p>
          </>
        ) : (
          <h2 className="text-2xl">No lessons to display</h2>
        )}
      </section>
      <AttendanceTable key={lesson?.id} lesson={lesson} />
    </>
  );
}
