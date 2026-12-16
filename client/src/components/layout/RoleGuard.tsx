import { home, role } from "../../features/auth/session";
import { Navigate, Outlet } from "react-router";
import type { Role } from "../../types/auth";

type RoleGuardProps = {
  allowedRole: Role;
};

export default function RoleGuard({ allowedRole }: RoleGuardProps) {
  if (role !== allowedRole) {
    return <Navigate to={home} replace />;
  }

  return <Outlet />;
}
