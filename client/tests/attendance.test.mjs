import test from "node:test";
import assert from "node:assert/strict";
import { currentLesson } from "../src/features/lessons/schedule.ts";
import { scan, mark, getRoster } from "../src/features/attendance/roster.ts";
import {
  initialPeople,
  duplicateField,
} from "../src/features/admin/directory.ts";
import { schoolTime } from "../src/lib/schoolTime.ts";

const date = "2026-12-16";
const at = (time) => ({ date, time });
const lesson = currentLesson(date, "09:00");
const check = (time, id = "1", records = {}) =>
  scan(initialPeople, records, at(time), id);
test("Stockholm time handles both offsets and date rollover", () => {
  assert.deepEqual(schoolTime(new Date("2026-12-15T23:15:00Z")), at("00:15"));
  assert.equal(schoolTime(new Date("2026-07-01T07:00:00Z")).time, "09:00");
});
test("no check-in before start, at end, or on weekends", () => {
  for (const t of ["08:59", "10:35"]) assert.equal(check(t).result, "closed");
  assert.equal(currentLesson("2026-12-19", "09:15"), undefined);
});
test("ten full minutes are allowed", () => {
  assert.equal(check("09:00").result, "Present");
  assert.equal(check("09:10").result, "Present");
  assert.equal(
    scan(initialPeople, {}, { ...at("09:10"), seconds: 1 }, "1").result,
    "Late",
  );
  assert.equal(check("09:11").result, "Late");
});
test("reject unknown, other class and staff IDs", () => {
  for (const id of ["unknown", "3", "4"])
    assert.equal(check("09:12", id).result, "invalid");
});
test("scans change one roster and do not overwrite corrections", () => {
  const records = check("09:20").records;
  const status = (lesson, entries) =>
    getRoster(initialPeople, entries, lesson).find((row) => row.id === "1")
      .status;
  assert.equal(status(lesson, records), "Late");
  assert.equal(status(currentLesson("2026-12-17", "10:30"), records), "Absent");
  assert.equal(check("09:22", "1", records).result, "duplicate");
  const corrected = mark(records, lesson.id, "1", "Absent");
  assert.equal(
    status(lesson, check("09:25", "1", corrected).records),
    "Absent",
  );
});
test("directory changes control class membership", () => {
  const moved = initialPeople.map((p) =>
    p.id === "1" ? { ...p, className: "TE23S" } : p,
  );
  assert.equal(scan(moved, {}, at("09:02"), "1").result, "invalid");
});
test("duplicates exclude self and compare email case-insensitively", () => {
  const user = initialPeople.find((p) => p.role === "Teacher");
  assert.equal(duplicateField(initialPeople, user), undefined);
  assert.equal(
    duplicateField(initialPeople, { ...user, id: "new" }),
    "personnummer",
  );
  assert.equal(
    duplicateField(initialPeople, {
      ...user,
      id: "new",
      personnummer: "19900515-0000",
      email: user.email.toUpperCase(),
    }),
    "email",
  );
});
