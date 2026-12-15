import { useState } from "react";

import CheckInHeader from "../../../components/common/CheckInHeader";
import LessonBanner from "../../../components/common/LessonBanner";
import { ScanForm } from "../../../components/common/ScanForm";

import type { Lesson } from "../../../types/attendance";

export default function CheckInPage() {
  const [submittedStudentId, setSubmittedStudentId] = useState<string | null>(
    null,
  );

  const lesson: Lesson = {
    name: "Software Engineering",
    timeRange: "10:30 AM – 12:00 PM",
  };

  // const lesson: Lesson | null = null;

  return (
    <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
      <CheckInHeader />
      <LessonBanner lesson={lesson} />

      {lesson && (
        <>
          <ScanForm onScan={setSubmittedStudentId} />

          {submittedStudentId && (
            <p className="mt-4 text-center text-sm text-white/90">
              Submitted student ID: {submittedStudentId}
            </p>
          )}
        </>
      )}
    </div>
  );
}
