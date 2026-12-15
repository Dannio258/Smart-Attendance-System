import { homeByRole, testRole } from "../../features/auth/testRole";
import { Navigate, Outlet } from "react-router";
import type { Role } from "../../types/auth";

type RoleGuardProps = {
  allowedRole: Role;
};

export default function RoleGuard({ allowedRole }: RoleGuardProps) {
  if (testRole !== allowedRole) {
    return <Navigate to={homeByRole[testRole]} replace />;
  }

  return <Outlet />;
}
