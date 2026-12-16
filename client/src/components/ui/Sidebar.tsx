import { useDirectory } from "../../features/admin/AdminDirectory";
import { role } from "../../features/auth/session";
import calendar from "../../assets/icons/calendar.svg";
import lessons from "../../assets/icons/lessonIcon.svg";
import staff from "../../assets/icons/staffIcon.svg";
import SidebarCard from "./SidebarCard";
import SidebarUser from "./SidebarUser";

const links = [
  {
    title: "Attendance",
    to: "/attendance",
    icon: calendar,
    role: "Teacher",
  },
  {
    title: "Lessons",
    to: "/lessons",
    icon: lessons,
    role: "Teacher",
  },
  {
    title: "Students",
    to: "/students",
    icon: lessons,
    role: "Admin",
  },
  {
    title: "Staff",
    to: "/staff",
    icon: staff,
    role: "Admin",
  },
];

export default function Sidebar() {
  const { people } = useDirectory();
  const user = people.find(
    (person) =>
      person.role === role && person.id === (role === "Teacher" ? "4" : "5"),
  );
  return (
    <aside className="border-surface/30 sticky top-0 flex h-dvh w-72 shrink-0 flex-col gap-6 overflow-y-auto border-r px-5 py-8">
      <h1 className="text-text-white px-4 text-xl leading-tight font-medium">
        NTI Gymnasiet Södertörn
      </h1>

      <nav
        aria-label="Staff"
        className="border-text flex flex-1 flex-col gap-3 border-y py-6"
      >
        {links
          .filter((link) => link.role === role)
          .map(({ role: _role, ...link }) => (
            <SidebarCard key={link.to} {...link} />
          ))}
      </nav>

      <SidebarUser
        name={user ? user.firstName + " " + user.lastName : role}
        role={role}
      />
    </aside>
  );
}
