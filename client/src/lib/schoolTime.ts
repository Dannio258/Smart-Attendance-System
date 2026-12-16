import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Stockholm",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function schoolTime(now = new Date()) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    clock.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  return { date: [year, month, day].join("-"), time: hour + ":" + minute };
}

export function useSchoolTime() {
  const [now, setNow] = useState(schoolTime);
  useEffect(() => {
    function update() {
      const next = schoolTime();
      setNow((prev) =>
        prev.date === next.date && prev.time === next.time ? prev : next,
      );
    }
    const timer = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return now;
}

// Date-only ISO strings use UTC for calendar arithmetic, independent of DST.
export function addDays(date: string, days: number) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

export function monday(date: string) {
  return addDays(date, -((new Date(date).getUTCDay() + 6) % 7));
}

export function formatDay(
  date: string,
  options: Intl.DateTimeFormatOptions = { dateStyle: "full" },
) {
  return new Date(date).toLocaleDateString("en-GB", {
    ...options,
    timeZone: "UTC",
  });
}

export function minutes(time: string) {
  const [hours, mins] = time.split(":").map(Number);
  return hours * 60 + mins;
}
