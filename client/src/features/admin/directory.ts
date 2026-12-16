import type { Role } from "../../types/auth";

export const classes = ["TE23S", "TE24S", "TE25S", "TE26S"] as const;
export type Person = {
  id: string;
  firstName: string;
  lastName: string;
  personnummer: string;
} & ({ role: "Student"; className: string } | { role: Role; email: string });

// Fictional fixtures. Passwords and administrator codes are never part of a row.
export const initialPeople: Person[] = [
  {
    id: "1",
    role: "Student",
    firstName: "Alma",
    lastName: "Berg",
    personnummer: "20080415-0000",
    className: "TE24S",
  },
  {
    id: "2",
    role: "Student",
    firstName: "Elias",
    lastName: "Lind",
    personnummer: "20080213-0000",
    className: "TE24S",
  },
  {
    id: "3",
    role: "Student",
    firstName: "Sara",
    lastName: "Nyberg",
    personnummer: "20070507-0000",
    className: "TE23S",
  },
  {
    id: "6",
    role: "Student",
    firstName: "Lea",
    lastName: "Holm",
    personnummer: "20080306-0000",
    className: "TE24S",
  },
  {
    id: "7",
    role: "Student",
    firstName: "Noah",
    lastName: "Ek",
    personnummer: "20080307-0000",
    className: "TE24S",
  },
  {
    id: "8",
    role: "Student",
    firstName: "Maja",
    lastName: "Lund",
    personnummer: "20080308-0000",
    className: "TE24S",
  },
  {
    id: "9",
    role: "Student",
    firstName: "Adam",
    lastName: "Strand",
    personnummer: "20080309-0000",
    className: "TE24S",
  },
  {
    id: "10",
    role: "Student",
    firstName: "Ella",
    lastName: "Westin",
    personnummer: "20080310-0000",
    className: "TE24S",
  },
  {
    id: "11",
    role: "Student",
    firstName: "Hugo",
    lastName: "Dahl",
    personnummer: "20080311-0000",
    className: "TE24S",
  },
  {
    id: "12",
    role: "Student",
    firstName: "Liam",
    lastName: "Sand",
    personnummer: "20080312-0000",
    className: "TE23S",
  },
  {
    id: "13",
    role: "Student",
    firstName: "Vera",
    lastName: "Lund",
    personnummer: "20080313-0000",
    className: "TE23S",
  },
  {
    id: "14",
    role: "Student",
    firstName: "Oscar",
    lastName: "Vik",
    personnummer: "20080314-0000",
    className: "TE23S",
  },
  {
    id: "15",
    role: "Student",
    firstName: "Amir",
    lastName: "Ali",
    personnummer: "20080315-0000",
    className: "TE23S",
  },
  {
    id: "16",
    role: "Student",
    firstName: "Sofia",
    lastName: "Berg",
    personnummer: "20080316-0000",
    className: "TE23S",
  },
  {
    id: "17",
    role: "Student",
    firstName: "Max",
    lastName: "Alm",
    personnummer: "20080317-0000",
    className: "TE23S",
  },
  {
    id: "18",
    role: "Student",
    firstName: "Iris",
    lastName: "Ek",
    personnummer: "20080318-0000",
    className: "TE23S",
  },
  {
    id: "4",
    role: "Teacher",
    firstName: "Erik",
    lastName: "Leander",
    personnummer: "19840421-0000",
    email: "erik@example.test",
  },
  {
    id: "5",
    role: "Admin",
    firstName: "Iris",
    lastName: "Holm",
    personnummer: "19910612-0000",
    email: "iris@example.test",
  },
];

export function duplicateField(people: Person[], person: Person) {
  const others = people.filter((item) => item.id !== person.id);
  if (others.some((item) => item.personnummer === person.personnummer))
    return "personnummer";
  if (
    person.role !== "Student" &&
    others.some(
      (item) =>
        item.role !== "Student" &&
        item.email.toLowerCase() === person.email.toLowerCase(),
    )
  )
    return "email";
}
