import type { Role } from "../../types/auth";

// Change this value to "Admin" or "Teacher", then refresh the page.
export const testRole: Role = "Admin";

export const homeByRole: Record<Role, string> = {
  Admin: "/students",
  Teacher: "/attendance",
};
