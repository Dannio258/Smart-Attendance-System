import { z } from "zod";
import { classes } from "./directory";

// Public development fixture only. Never put a real secret here.
const mockAdminCode = import.meta.env.DEV ? "SAS-DEMO" : null;

export function registrationSchema(editing: boolean) {
  return z
    .object({
      role: z.enum(["Student", "Teacher", "Admin"]),
      firstName: z.string().trim().min(1, "Enter a first name"),
      lastName: z.string().trim().min(1, "Enter a last name"),
      personnummer: z
        .string()
        .trim()
        .regex(/^\d{8}-\d{4}$/, "Use YYYYMMDD-XXXX")
        .refine((value) => {
          const iso =
            value.slice(0, 4) +
            "-" +
            value.slice(4, 6) +
            "-" +
            value.slice(6, 8);
          return z.iso.date().safeParse(iso).success;
        }, "Enter a valid birth date"),
      className: z.string(),
      email: z.string().trim(),
      password: z.string(),
      adminCode: z.string(),
    })
    .superRefine((values, ctx) => {
      function issue(field: string, message: string) {
        ctx.addIssue({ code: "custom", path: [field], message });
      }
      if (values.role === "Student") {
        if (!classes.some((name) => name === values.className))
          issue("className", "Select a class");
        return;
      }
      if (!z.email().safeParse(values.email).success)
        issue("email", "Enter a valid email address");
      if (!editing && !values.password.trim())
        issue("password", "Enter a password");
      if (
        !editing &&
        values.role === "Admin" &&
        values.adminCode !== mockAdminCode
      )
        issue("adminCode", "Incorrect admin code");
    });
}
export type Registration = z.infer<ReturnType<typeof registrationSchema>>;
