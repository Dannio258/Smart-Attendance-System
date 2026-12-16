import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../components/ui/Button";
import FormField from "../../../components/ui/FormField";
import Input from "../../../components/ui/Input";
import { classes, type Person } from "../directory";
import { registrationSchema, type Registration } from "../registrationSchema";
import { useDirectory } from "../AdminDirectory";

type Props = {
  person?: Person;
  initialRole: Person["role"];
  cancel: () => void;
  onSave: (person: Person) => void;
};

export default function PersonForm({
  person,
  initialRole,
  cancel,
  onSave,
}: Props) {
  const { save } = useDirectory();

  const form = useForm<Registration>({
    resolver: zodResolver(registrationSchema(!!person)),
    defaultValues: {
      role: person?.role ?? initialRole,
      firstName: person?.firstName ?? "",
      lastName: person?.lastName ?? "",
      personnummer: person?.personnummer ?? "",
      className: person?.role === "Student" ? person.className : "",
      email: person && person.role !== "Student" ? person.email : "",
      password: "",
      adminCode: "",
    },
  });
  const { watch, handleSubmit, setError } = form;
  const role = watch("role");
  function submit(values: Registration) {
    const { firstName, lastName, personnummer, role, className, email } =
      values;
    const base = {
      id: person?.id ?? crypto.randomUUID(),
      firstName,
      lastName,
      personnummer,
    };
    const candidate: Person =
      role === "Student"
        ? { ...base, role, className }
        : { ...base, role, email };
    const conflict = save(candidate);
    if (conflict) {
      setError(
        conflict,
        {
          message:
            conflict === "email"
              ? "This email is already registered"
              : "This personnummer is already registered",
        },
        { shouldFocus: true },
      );
      return;
    }
    onSave(candidate);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="mt-5 space-y-4 text-left text-text-white"
    >
      <PersonFields role={role} editing={!!person} form={form} />{" "}
      <div className="flex justify-end gap-3 pt-2 text-sm">
        <Button variant="neutral" onClick={cancel}>
          Cancel
        </Button>
        <Button type="submit">
          {person ? "Save changes" : "Add " + role.toLowerCase()}
        </Button>
      </div>
    </form>
  );
}

function PersonFields({
  role,
  editing,
  form,
}: {
  role: Registration["role"];
  editing: boolean;
  form: UseFormReturn<Registration>;
}) {
  const {
    register,
    clearErrors,
    formState: { errors },
  } = form;
  const [show, setShow] = useState(false);
  function field(
    name: Exclude<keyof Registration, "role" | "className">,
    label: string,
    placeholder: string,
    type = "text",
  ) {
    return (
      <FormField
        label={label}
        error={errors[name]?.message}
        required
        action={
          name === "password" ? (
            <button
              type="button"
              className="text-text text-xs cursor-pointer"
              onClick={() => setShow(!show)}
            >
              {show ? "Hide" : "Show"}
            </button>
          ) : undefined
        }
      >
        {(attrs) => (
          <Input
            {...attrs}
            {...register(name)}
            type={type}
            placeholder={placeholder}
            autoComplete={type === "password" ? "new-password" : "off"}
            className="text-sm sm:py-3! sm:px-4!"
          />
        )}
      </FormField>
    );
  }

  return (
    <>
      {" "}
      <fieldset disabled={editing}>
        <legend className="mb-1 text-sm">Role</legend>
        <div className="flex gap-6">
          {(["Student", "Teacher", "Admin"] as const).map((item) => (
            <label key={item} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                value={item}
                {...register("role", { onChange: () => clearErrors() })}
                className="accent-text"
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-5">
        {field("firstName", "First name", "Enter first name")}
        {field("lastName", "Last name", "Enter last name")}
      </div>
      {field("personnummer", "Personnummer", "YYYYMMDD-XXXX")}
      {role === "Student" ? (
        <FormField label="Class" required error={errors.className?.message}>
          {(attrs) => (
            <select
              {...attrs}
              {...register("className")}
              className="rounded-md bg-text-white px-4 py-3 text-background text-sm"
            >
              <option value="">Select a class</option>
              {classes.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          )}
        </FormField>
      ) : (
        <>
          {field("email", "Email address", "name@example.com", "email")}
          {!editing &&
            field(
              "password",
              "Password",
              "Enter password",
              show ? "text" : "password",
            )}
          {role === "Admin" &&
            !editing &&
            field(
              "adminCode",
              "Secret admin code",
              "Enter admin code",
              "password",
            )}
        </>
      )}
    </>
  );
}
