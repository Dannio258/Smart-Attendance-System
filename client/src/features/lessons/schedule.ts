import type { Lesson } from "../../types/attendance";
import { addDays, monday } from "../../lib/schoolTime.ts";

export interface ScheduledLesson extends Lesson {
  id: string;
  date: string;
  start: string;
  end: string;
  room: string;
  group: string;
}

// Monday = 0. Replace the weekly fixtures with dated lessons from the API.
const timetable = [
  [0, "09:00", "10:30", "Programming", "TE24S", "12"],
  [0, "13:00", "14:30", "Web Development", "TE23S", "11"],
  [1, "09:00", "10:35", "Web Development", "TE24S", "11"],
  [1, "12:00", "13:30", "Programming", "TE23S", "12"],
  [2, "09:00", "10:35", "Web Development", "TE24S", "11"],
  [2, "11:00", "12:30", "Programming", "TE23S", "12"],
  [3, "10:00", "11:30", "Programming", "TE24S", "12"],
  [3, "13:00", "14:30", "Web Development", "TE23S", "11"],
  [4, "09:00", "10:35", "Web Development", "TE23S", "11"],
] as const;

export function getWeek(firstDay: string): ScheduledLesson[] {
  return timetable.map(([day, start, end, name, group, room]) => {
    const date = addDays(firstDay, day);
    return {
      id: [date, start, group, room].join(":"),
      date,
      start,
      end,
      timeRange: start + " – " + end,
      name,
      group,
      room,
    };
  });
}

export function currentLesson(date: string, time: string) {
  return getWeek(monday(date)).find(
    (lesson) =>
      lesson.date === date && lesson.start <= time && time < lesson.end,
  );
}
