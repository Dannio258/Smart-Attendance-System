import { useRef } from "react";
import Modal from "../../../components/ui/Modal";
import { useForm, type UseFormReset } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import FormField from "../../../components/ui/FormField";
import { loginSchema, type LoginFormValues } from "../schemas/loginSchema";

type LoginFormProps = {
  onSubmit: (
    data: LoginFormValues,
    reset: UseFormReset<LoginFormValues>,
  ) => void | Promise<void>;
};

export default function LoginForm({ onSubmit }: LoginFormProps) {
  const confirmation = useRef<HTMLDialogElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <>
      <h2 className="text-text mb-5 text-center text-3xl font-bold sm:text-4xl">
        Staff Login
      </h2>
      <form
        noValidate
        onSubmit={
          handleSubmit((data) => onSubmit(data, reset))
        }
        className="flex flex-col gap-7"
      >
        <FormField label="Email address" error={errors.email?.message} required>
          {(field) => (
            <Input
              {...field}
              {...register("email")}
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
            />
          )}
        </FormField>

        <FormField
          label="Password"
          error={errors.password?.message}
          required
          action={
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => confirmation.current?.showModal()}
              className="text-text-muted cursor-pointer text-sm hover:underline"
            >
              Forgot password?
            </button>
          }
        >
          {(field) => (
            <Input
              {...field}
              {...register("password")}
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
            />
          )}
        </FormField>

        <Button
          className="py-3"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>
      </form>
      <Modal ref={confirmation} title="Confirmation">
        <p>Your request has been sent!</p>
        <p>Contact school IT for further information.</p>
      </Modal>
    </>
  );
}
