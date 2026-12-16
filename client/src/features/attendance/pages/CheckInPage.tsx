import { useState } from "react";
import CheckInHeader from "../../../components/common/CheckInHeader";
import LessonBanner from "../../../components/common/LessonBanner";
import { ScanForm } from "../../../components/common/ScanForm";
import { useSchoolTime } from "../../../lib/schoolTime";
import { currentLesson } from "../../lessons/schedule";
import { useAttendance } from "../AttendanceProvider";

const messages = {
  Present: "Checked in — Present",
  Late: "Checked in — Late",
  invalid: "ID not recognised for this class.",
  duplicate: "Attendance already recorded.",
  closed: "No ongoing lesson",
};

function LessonScan() {
  const { checkIn } = useAttendance();
  const [message, setMessage] = useState("");
  return (
    <>
      <ScanForm onScan={(id) => setMessage(messages[checkIn(id)])} />
      <p role="status" className="mt-4 text-sm text-text-white">
        {message}
      </p>
    </>
  );
}
export default function CheckInPage() {
  const { date, time } = useSchoolTime();
  const lesson = currentLesson(date, time);
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
      <CheckInHeader />
      {import.meta.env.DEV ? (
        <>
          <LessonBanner lesson={lesson ?? null} />
          {lesson && <LessonScan key={lesson.id} />}
        </>
      ) : (
        <p className="text-text-muted">
          Check-in is unavailable. Please contact your teacher.
        </p>
      )}
    </div>
  );
}
