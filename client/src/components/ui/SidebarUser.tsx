import { endSession } from "../../features/auth/session";
import type { Role } from "../../types/auth";
import { useRef } from "react";
import { useNavigate } from "react-router";
import Button from "./Button";
import Modal from "./Modal";
import userIcon from "../../assets/icons/user.svg";

type SidebarUserProps = {
  name: string;
  role: Role;
};

export default function SidebarUser({ name, role }: SidebarUserProps) {
  const navigate = useNavigate();
  const confirmation = useRef<HTMLDialogElement>(null);

  function signOut() {
    endSession();

    navigate("/", { replace: true });
  }

  return (
    <>
      <div className="flex flex-col items-center gap-5">
        <div className="flex w-full items-center gap-3">
          <img src={userIcon} alt="" className="size-9 shrink-0" />

          <div className="flex flex-1 flex-col items-center gap-1">
            <p className="text-text-white text-base font-medium">{name}</p>
            <p className="text-text-muted text-xs">{role}</p>
          </div>
        </div>

        <Button
          className="px-6 text-sm"
          onClick={() => confirmation.current?.showModal()}
        >
          Sign Out
        </Button>
      </div>

      <Modal ref={confirmation} title="Logout Confirmation">
        <p>Are you sure you want to log out?</p>

        <div className="mt-4 flex justify-center gap-4">
          <Button variant="secondary" className="text-sm" onClick={signOut}>
            Confirm
          </Button>

          <Button
            variant="neutral"
            className="text-sm"
            onClick={() => confirmation.current?.close()}
          >
            Cancel
          </Button>
        </div>
      </Modal>
    </>
  );
}
