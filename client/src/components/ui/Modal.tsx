import { useId, type ReactNode, type Ref } from "react";

type ModalProps = {
  ref: Ref<HTMLDialogElement>;
  title: string;
  wide?: boolean;
  onClose?: () => void;
  children: ReactNode;
};

export default function Modal({
  ref,
  title,
  children,
  wide,
  onClose,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      aria-describedby={wide ? undefined : descriptionId}
      className={`m-auto w-[90%] ${wide ? "max-w-xl" : "max-w-sm"} rounded-xl bg-background px-6 py-10 text-center text-text-white backdrop:bg-text-muted/50`}
    >
      <form method="dialog" className="absolute right-2 top-1">
        <button
          aria-label="Close"
          className="size-10 cursor-pointer text-2xl font-bold text-text-muted hover:text-text-white focus-visible:outline-text"
        >
          ×
        </button>
      </form>
      <h2 id={titleId} className="mb-2 text-lg font-medium">
        {title}
      </h2>
      <div
        id={descriptionId}
        className="space-y-1 text-xs leading-5 text-text-muted"
      >
        {children}
      </div>
    </dialog>
  );
}
