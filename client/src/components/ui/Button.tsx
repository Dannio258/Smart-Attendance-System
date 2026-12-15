import type { ComponentProps } from "react";
import { buttonClasses, type variants } from "./buttonClasses";

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
};

export default function Button({
  variant,
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${buttonClasses(variant)} ${className}`}
    />
  );
}
