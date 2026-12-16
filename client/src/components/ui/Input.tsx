import type { ComponentProps } from "react";

export default function Input({
  className = "",
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      {...props}
      className={`w-full rounded-md border border-surface px-3 py-2
        bg-text-white text-background placeholder:text-background sm:px-6 sm:py-4
        focus:ring-2 focus:ring-surface focus:outline-none
        aria-invalid:border-text disabled:opacity-50 ${className}`}
    />
  );
}
