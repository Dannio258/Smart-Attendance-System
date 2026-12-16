import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import PageHeader from "../../../components/common/PageHeader";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import PersonTable from "../components/PersonTable";
import { useSchoolTime } from "../../../lib/schoolTime";
import { useDebouncedSearch } from "../../../hooks/useDebouncedSearch";
import PersonForm from "../components/PersonForm";
import { useDirectory } from "../AdminDirectory";
import type { Person } from "../directory";

import type { RowAction } from "../components/PersonTable";
type Action = { kind: "add" } | RowAction;

export default function ManagerPage({ students }: { students: boolean }) {
  const { date } = useSchoolTime();
  const navigate = useNavigate();
  const { people, remove } = useDirectory();
  const { search, setSearch, query } = useDebouncedSearch();
  const [action, setAction] = useState<Action | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = students ? "Student Manager" : "Staff Manager";
  const visible = people.filter((person) => {
    if ((person.role === "Student") !== students) return false;
    return [
      person.firstName,
      person.lastName,
      person.personnummer,
      person.role === "Student" ? person.className : person.email,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  function open(next: Action) {
    setAction(next);
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
  }
  function submit(person: Person) {
    close();
    setSearch("");
    if ((person.role === "Student") !== students)
      navigate(person.role === "Student" ? "/students" : "/staff");
  }
  return (
    <>
      <PageHeader title={title} date={date} />
      <Button
        variant="secondary"
        className="mb-2 text-sm"
        onClick={() => open({ kind: "add" })}
      >
        + Add
      </Button>
      <PersonTable
        students={students}
        people={visible}
        search={search}
        setSearch={setSearch}
        open={open}
      />
      <Modal
        ref={dialog}
        onClose={() => setAction(null)}
        wide={action?.kind !== "delete"}
        title={
          action?.kind === "delete"
            ? "Delete confirmation"
            : action?.kind === "edit"
              ? "Edit details"
              : "Registration"
        }
      >
        {action &&
          (action.kind === "delete" ? (
            <>
              <p>
                Delete {action.person.firstName} {action.person.lastName}?
              </p>
              <div className="mt-4 flex justify-center gap-4 text-sm">
                <Button
                  variant="danger"
                  onClick={() => {
                    remove(action.person.id);
                    close();
                  }}
                >
                  Confirm
                </Button>
                <Button variant="secondary" onClick={close}>
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <PersonForm
              initialRole={students ? "Student" : "Teacher"}
              person={action.kind === "edit" ? action.person : undefined}
              onSave={submit}
              cancel={close}
            />
          ))}
      </Modal>
    </>
  );
}
