import { useId, type ReactNode, type Ref } from "react";

type ModalProps = {
  ref: Ref<HTMLDialogElement>;
  title: string;
  children: ReactNode;
};

export default function Modal({ ref, title, children }: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="m-auto w-[90%] max-w-sm rounded-xl bg-background px-6 py-10 text-center text-text-white backdrop:bg-text-muted/50"
    >
      <form method="dialog" className="absolute right-2 top-1">
        <button
          aria-label="Close"
          className="size-10 cursor-pointer text-2xl font-bold text-text-accent hover:text-text-white focus-visible:outline-text"
        >
          ×
        </button>
      </form>
      <h2 id={titleId} className="mb-2 text-lg font-medium">{title}</h2>
      <div id={descriptionId} className="space-y-1 text-xs leading-5 text-text-muted">
        {children}
      </div>
    </dialog>
  );
}
