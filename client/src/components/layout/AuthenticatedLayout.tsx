import { Navigate, Outlet } from "react-router";
import Sidebar from "../ui/Sidebar";

export default function AuthenticatedLayout() {
  const isAuthenticated = sessionStorage.getItem("isAuthenticated") === "true";

  if (!import.meta.env.DEV || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-background flex min-h-dvh">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <div className="mx-auto w-[90%] py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

