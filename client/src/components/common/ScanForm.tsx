import { useState } from "react";
import type { FormEvent } from "react";
import type { ScanFormProps } from "../../types/attendance";

export function ScanForm({ onScan }: ScanFormProps) {
  const [studentId, setStudentId] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentId.trim()) return;
    onScan(studentId.trim());
    setStudentId("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex w-full max-w-xs flex-col items-center gap-4"
    >
      <input
        type="text"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        aria-label="Student ID"
        autoComplete="off"
        autoFocus
        placeholder="Scan or enter student ID"
        className="w-full rounded-md border border-white/60 bg-transparent px-4 py-3 text-center text-sm text-white placeholder-white/70 focus:border-text focus:outline-none"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-md bg-surface px-8 py-2.5 text-sm font-bold text-background transition-colors hover:brightness-110"
      >
        Check in
      </button>
    </form>
  );
}
