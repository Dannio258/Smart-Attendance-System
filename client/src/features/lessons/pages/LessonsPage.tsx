import { useRef, useState } from "react";
import PageHeader from "../../../components/common/PageHeader";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import {
  useSchoolTime,
  monday,
  addDays,
  formatDay,
  minutes,
} from "../../../lib/schoolTime";
import { getWeek, type ScheduledLesson } from "../schedule";

const firstHour = 8;
const hours = Array.from({ length: 9 }, (_, i) => firstHour + i);
const hourHeight = 68;
const dayLabel = { day: "numeric", month: "short" } as const;

export default function LessonsPage() {
  const { date } = useSchoolTime();
  const [offset, setOffset] = useState(0);
  const start = addDays(monday(date), offset * 7);
  const days = Array.from({ length: 5 }, (_, i) => addDays(start, i));
  const lessons = getWeek(start);
  const [selected, setSelected] = useState<ScheduledLesson>();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <PageHeader title="Lesson Manager" date={date} />
      <section
        aria-label="Weekly schedule"
        className="overflow-hidden rounded-xl border border-background/20 bg-text-white/40"
      >
        <div className="bg-surface flex items-center justify-between gap-3 px-4 py-3">
          <p className="font-medium" aria-live="polite">
            {formatDay(start, dayLabel)} –{" "}
            {formatDay(days[4], { ...dayLabel, year: "numeric" })}
          </p>
          <div className="flex items-center gap-2">
            <Button
              aria-label="Previous week"
              variant="secondary"
              onClick={() => setOffset(offset - 1)}
            >
              ←
            </Button>
            <Button className="text-sm" onClick={() => setOffset(0)}>
              Today
            </Button>
            <Button
              aria-label="Next week"
              variant="secondary"
              onClick={() => setOffset(offset + 1)}
            >
              →
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="grid min-w-[740px] grid-cols-[68px_repeat(5,minmax(0,1fr))] divide-x divide-background/15">
            <div className="text-center text-xs">
              <div className="h-12" />
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="border-background/15 border-t pt-2"
                  style={{ height: hourHeight }}
                >
                  {String(hour).padStart(2, "0")}:00
                </div>
              ))}
            </div>
            {days.map((day) => (
              <div key={day}>
                <h2
                  className={`flex h-12 items-center justify-center text-sm font-medium ${day === date ? "bg-background text-text" : ""}`}
                >
                  {formatDay(day, {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}
                </h2>
                <div className="relative">
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      className="border-background/15 border-t"
                      style={{ height: hourHeight }}
                    />
                  ))}
                  {lessons
                    .filter((item) => item.date === day)
                    .map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => {
                          setSelected(item);
                          dialog.current?.showModal();
                        }}
                        style={{
                          top:
                            (minutes(item.start) / 60 - firstHour) * hourHeight,
                          height:
                            ((minutes(item.end) - minutes(item.start)) *
                              hourHeight) /
                              60 -
                            3,
                        }}
                        className={`absolute inset-x-1 flex cursor-pointer flex-col justify-center gap-1 rounded-md border border-background/20 px-2 text-left text-xs hover:ring-2 hover:ring-inset hover:ring-background focus-visible:outline-background ${item.name === "Programming" ? "bg-text" : "bg-surface/55"}`}
                      >
                        <strong>{item.name}</strong>
                        <span>{item.timeRange}</span>
                        <span>{item.group}</span>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Modal ref={dialog} title={selected?.name ?? "Lesson details"}>
        {selected && (
          <>
            <p>{formatDay(selected.date)}</p>
            <p>{selected.timeRange}</p>
            <p>
              {selected.group} · Room {selected.room}
            </p>
          </>
        )}
      </Modal>
    </>
  );
}
