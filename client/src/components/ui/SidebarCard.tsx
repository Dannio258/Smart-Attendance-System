import { NavLink } from "react-router";

type SidebarCardProps = {
  title: string;
  icon: string;
  to: string;
};

export default function SidebarCard({ title, icon, to }: SidebarCardProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `focus-visible:outline-text flex items-center gap-3 rounded-md px-4 py-3 text-md font-medium transition-colors focus-visible:outline-2 ${
          isActive
            ? "bg-text/10 text-text"
            : "text-text-muted hover:bg-surface/15 hover:text-text-white"
        }`
      }
    >
      <span
        aria-hidden="true"
        className="size-5 shrink-0 bg-current mask-contain mask-center mask-no-repeat"
        style={{ maskImage: `url("${icon}")` }}
      />
      {title}
    </NavLink>
  );
}
