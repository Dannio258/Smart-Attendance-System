import { createContext, useContext, useState, type ReactNode } from "react";
import { duplicateField, initialPeople, type Person } from "./directory";

type Directory = {
  people: Person[];
  save: (person: Person) => ReturnType<typeof duplicateField>;
  remove: (id: string) => void;
};
const DirectoryContext = createContext<Directory | null>(null);
export function useDirectory() {
  const directory = useContext(DirectoryContext);
  if (!directory) throw new Error("Missing directory provider");
  return directory;
}
export default function AdminDirectory({ children }: { children: ReactNode }) {
  const [people, setPeople] = useState<Person[]>(
    import.meta.env.DEV ? initialPeople : [],
  );
  function save(person: Person) {
    const conflict = duplicateField(people, person);
    if (conflict) return conflict;
    setPeople((rows) => [
      person,
      ...rows.filter((row) => row.id !== person.id),
    ]);
  }
  function remove(id: string) {
    setPeople((rows) => rows.filter((row) => row.id !== id));
  }
  return (
    <DirectoryContext.Provider value={{ people, save, remove }}>
      {children}
    </DirectoryContext.Provider>
  );
}
