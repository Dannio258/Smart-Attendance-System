import type { Person } from "../admin/directory";
import { currentLesson, type ScheduledLesson } from "../lessons/schedule.ts";
import { minutes } from "../../lib/schoolTime.ts";

export const statuses = ["Present", "Absent", "Late"] as const;
export type Status = (typeof statuses)[number];
export type RecordsByLesson = Record<string, Record<string, Status>>;
export type Student = { id: string; name: string; status: Status };

export function getRoster(
  people: Person[],
  records: RecordsByLesson,
  lesson: ScheduledLesson,
): Student[] {
  return people
    .filter(
      (person) =>
        person.role === "Student" && person.className === lesson.group,
    )
    .map(({ id, firstName, lastName }) => ({
      id,
      name: firstName + " " + lastName,
      status: records[lesson.id]?.[id] ?? "Absent",
    }));
}

export function mark(
  records: RecordsByLesson,
  lessonId: string,
  id: string,
  status: Status,
) {
  return { ...records, [lessonId]: { ...records[lessonId], [id]: status } };
}

export function scan(
  people: Person[],
  records: RecordsByLesson,
  now: { date: string; time: string; seconds?: number },
  id: string,
) {
  const lesson = currentLesson(now.date, now.time);
  if (!lesson) return { records, result: "closed" as const };
  if (!getRoster(people, records, lesson).some((student) => student.id === id))
    return { records, result: "invalid" as const };
  // An explicit mark, even Absent, is a teacher decision. Only unmarked rows accept scans.
  if (records[lesson.id]?.[id])
    return { records, result: "duplicate" as const };
  const elapsed =
    (minutes(now.time) - minutes(lesson.start)) * 60 + (now.seconds ?? 0);
  const result = elapsed > 600 ? "Late" : "Present";
  return { records: mark(records, lesson.id, id, result), result } as const;
}
