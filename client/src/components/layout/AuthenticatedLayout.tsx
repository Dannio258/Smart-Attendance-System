import { signedIn } from "../../features/auth/session";
import { Navigate, Outlet } from "react-router";
import Sidebar from "../ui/Sidebar";

export default function AuthenticatedLayout() {
  if (!signedIn()) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-background flex min-h-dvh">
      <Sidebar />

      <main className="min-w-0 flex-1 bg-text-muted text-background">
        <div className="mx-auto w-[90%] py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
