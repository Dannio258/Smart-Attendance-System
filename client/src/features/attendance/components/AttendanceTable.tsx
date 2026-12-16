import { useState } from "react";
import { useDebouncedSearch } from "../../../hooks/useDebouncedSearch";
import Input from "../../../components/ui/Input";
import type { ScheduledLesson } from "../../lessons/schedule";
import { useAttendance } from "../AttendanceProvider";
import { statuses } from "../roster";

export default function AttendanceTable({
  lesson,
}: {
  lesson: ScheduledLesson | undefined;
}) {
  const attendance = useAttendance();
  const rows = lesson ? attendance.roster(lesson) : [];
  const { search, setSearch, query } = useDebouncedSearch();
  const [editing, setEditing] = useState<string | null>(null);

  const visible = rows.filter((row) => row.name.toLowerCase().includes(query));
  function update(id: string, value: string) {
    const status = statuses.find((item) => item === value);
    if (!status || !lesson) return;
    attendance.update(lesson, id, status);
    setEditing(null);
  }
  return (
    <div className="overflow-hidden rounded-xl border border-background/15 bg-text-white/40">
      <table
        aria-label="Class attendance"
        className="w-full table-fixed text-left text-sm"
      >
        <thead className="bg-background/85 text-text-white">
          <tr>
            <th className="w-[33%] px-5 py-3 font-medium">Name</th>
            <th className="w-[25%] font-medium">Check-In</th>
            <th className="pr-4 font-medium">
              <div className="flex flex-wrap items-center justify-between gap-2 py-2">
                Action
                <Input
                  type="search"
                  aria-label="Find a student"
                  placeholder="Find a student"
                  disabled={!lesson}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="max-w-48 text-xs sm:px-3! sm:py-2!"
                />
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-background/15 divide-y">
          {visible.map((row) => (
            <tr key={row.id} className="h-12 hover:bg-text-white/30">
              <td className="px-5">{row.name}</td>
              <td>
                {editing === row.id ? (
                  <select
                    autoFocus
                    aria-label={"Status for " + row.name}
                    className="rounded border border-background bg-text-white px-2 py-1"
                    value={row.status}
                    onChange={(event) => update(row.id, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setEditing(null);
                    }}
                  >
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden
                      className={`size-2 rounded-full ${row.status === "Absent" ? "bg-text-accent" : row.status === "Late" ? "bg-text ring-1 ring-background/30" : "bg-surface"}`}
                    />
                    {row.status}
                  </span>
                )}
              </td>
              <td>
                <button
                  type="button"
                  aria-label={
                    (editing === row.id ? "Cancel editing " : "Edit ") +
                    row.name
                  }
                  className="cursor-pointer rounded-full border border-background/60 px-5 py-1 text-xs hover:bg-background hover:text-text-white"
                  onClick={() => setEditing(editing === row.id ? null : row.id)}
                >
                  {editing === row.id ? "Cancel" : "Edit"}
                </button>
              </td>
            </tr>
          ))}
          {lesson && !visible.length && (
            <tr className="h-12">
              <td colSpan={3} className="px-5">
                No students found
              </td>
            </tr>
          )}
          {Array.from(
            {
              length: Math.max(
                0,
                8 - visible.length - Number(!!lesson && !visible.length),
              ),
            },
            (_, i) => (
              <tr key={i} aria-hidden className="h-12">
                <td colSpan={3} />
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}
