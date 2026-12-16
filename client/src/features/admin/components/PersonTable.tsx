import Input from "../../../components/ui/Input";
import type { Person } from "../directory";
export type RowAction = { kind: "edit" | "delete"; person: Person };
type Props = {
  students: boolean;
  people: Person[];
  search: string;
  setSearch: (value: string) => void;
  open: (action: RowAction) => void;
};
export default function PersonTable({
  students,
  people,
  search,
  setSearch,
  open,
}: Props) {
  const title = students ? "Student Manager" : "Staff Manager";
  const columns = students
    ? ["Name", "Personnummer", "Class"]
    : ["Name", "Personnummer", "Email", "Role", "Password"];
  return (
    <div className="overflow-x-auto rounded-xl border border-background/15 bg-text-white/40">
      <table aria-label={title} className="w-full text-left text-sm">
        <thead className="bg-background/85 text-text-white">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-3 py-3 font-medium">
                {column}
              </th>
            ))}
            <th className="w-48 p-2">
              <Input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label={students ? "Find a student" : "Find staff"}
                placeholder={students ? "Find a student" : "Find staff"}
                className="min-w-36 text-xs font-normal sm:px-3! sm:py-2!"
              />
            </th>
          </tr>
        </thead>
        <tbody className="divide-background/15 divide-y">
          {people.map((person) => {
            const name = person.firstName + " " + person.lastName;
            return (
              <tr key={person.id} className="h-12 hover:bg-text-white/30">
                <td className="max-w-60 wrap-break-word px-3">{name}</td>
                <td className="whitespace-nowrap px-3">
                  {person.personnummer}
                </td>
                {person.role === "Student" ? (
                  <td className="px-3">{person.className}</td>
                ) : (
                  <>
                    <td className="max-w-64 break-all px-3">{person.email}</td>
                    <td className="px-3">{person.role}</td>
                    <td className="px-3" aria-label="Masked password">
                      ••••••••
                    </td>
                  </>
                )}
                <td>
                  <div className="flex items-center justify-center gap-4 text-xs font-medium">
                    <button
                      type="button"
                      className="cursor-pointer rounded-full border border-background/60 px-4 py-1 hover:bg-background hover:text-text-white"
                      aria-label={"Edit " + name}
                      onClick={() => open({ kind: "edit", person })}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-text-accent-dark cursor-pointer py-2 hover:underline"
                      aria-label={"Delete " + name}
                      onClick={() => open({ kind: "delete", person })}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
          {!people.length && (
            <tr className="h-12">
              <td className="px-3" colSpan={columns.length + 1}>
                {search.trim() ? "No matches found" : "No records yet"}
              </td>
            </tr>
          )}
          {Array.from(
            { length: Math.max(0, 12 - Math.max(1, people.length)) },
            (_, i) => (
              <tr className="h-12" aria-hidden key={i}>
                <td colSpan={columns.length + 1} />
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}
