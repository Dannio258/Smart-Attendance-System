import { Link, useMatch } from "react-router";
import { buttonClasses } from "../ui/buttonClasses";

export default function Navbar() {
  const onLogin = useMatch("/login");

  return (
    <nav className="flex items-center justify-between gap-3 border-b border-text py-4">
      <h1 className="text-base font-medium text-text-muted sm:text-2xl">
        NTI Gymnasiet Södertörn
      </h1>
      <Link
        to={onLogin ? "/" : "/login"}
        className={
          onLogin
            ? "shrink-0 rounded-lg bg-text-white/10 px-3 py-2 text-xs font-medium text-text-white hover:bg-text-white/20 sm:px-7 sm:text-base"
            : buttonClasses("secondary")
        }
      >
        {onLogin ? "Back to check-in" : "Login"}
      </Link>
    </nav>
  );
}
