import { useId, type ReactNode } from "react";

type FieldAttributes = {
  id: string;
  required: boolean;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

type FormFieldProps = {
  label: string;
  action?: ReactNode;
  error?: string | undefined;
  required?: boolean;
  children: (attributes: FieldAttributes) => ReactNode;
};

export default function FormField({
  label,
  action,
  children,
  error,
  required = false,
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm text-text-white">
          {label}
        </label>
        {action}
      </div>
      {children({
        id,
        required,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} role="alert" className="text-sm text-text">
          {error}
        </p>
      )}
    </div>
  );
}
