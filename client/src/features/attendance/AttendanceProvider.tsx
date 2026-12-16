import { createContext, useContext, useState, type ReactNode } from "react";
import { useDirectory } from "../admin/AdminDirectory";
import { schoolTime } from "../../lib/schoolTime";
import {
  getRoster,
  mark,
  scan,
  type Status,
  type RecordsByLesson,
} from "./roster";
import { currentLesson, type ScheduledLesson } from "../lessons/schedule";

function useAttendanceData() {
  const { people } = useDirectory();
  const [records, setRecords] = useState<RecordsByLesson>({});
  function checkIn(id: string) {
    const now = new Date();
    const outcome = scan(
      people,
      records,
      { ...schoolTime(now), seconds: now.getUTCSeconds() },
      id,
    );
    setRecords(outcome.records);
    return outcome.result;
  }
  function update(lesson: ScheduledLesson, id: string, status: Status) {
    const { date, time } = schoolTime();
    if (currentLesson(date, time)?.id !== lesson.id) return;
    setRecords((previous) => mark(previous, lesson.id, id, status));
  }
  return {
    checkIn,
    update,
    roster: (lesson: ScheduledLesson) => getRoster(people, records, lesson),
  };
}
const Context = createContext<ReturnType<typeof useAttendanceData> | null>(
  null,
);
export function useAttendance() {
  const value = useContext(Context);
  if (!value) throw new Error("Missing attendance provider");
  return value;
}
export default function AttendanceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const data = useAttendanceData();
  return <Context.Provider value={data}>{children}</Context.Provider>;
}
