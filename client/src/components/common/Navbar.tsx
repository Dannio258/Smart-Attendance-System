import { Link, useMatch } from "react-router";
import { buttonClasses } from "../ui/buttonClasses";

export default function Navbar() {
  const onLogin = useMatch("/login");

  return (
    <nav className="border-text flex items-center justify-between gap-3 border-b py-4">
      <h1 className="text-text-muted text-base font-medium sm:text-2xl">
        NTI Gymnasiet Södertörn
      </h1>
      <Link
        to={onLogin ? "/" : "/login"}
        className={
          onLogin
            ? "bg-text-white/10 text-text-muted hover:bg-text-white/20 shrink-0 rounded-lg px-3 py-2 text-xs font-medium sm:px-7 sm:text-base"
            : buttonClasses("secondary")
        }
      >
        {onLogin ? "Back to check-in" : "Login"}
      </Link>
    </nav>
  );
}
