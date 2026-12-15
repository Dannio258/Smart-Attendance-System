export const variants = {
  primary: "bg-text text-background hover:brightness-110",
  secondary: "bg-surface text-background hover:brightness-110",
  danger: "bg-text-accent text-text-white hover:bg-text-accent-dark",
  neutral: "bg-text-white text-background hover:brightness-95",
};
export function buttonClasses(variant: keyof typeof variants = "primary") {
  return `cursor-pointer rounded-md px-4 py-2 font-medium transition-[background-color,filter]
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text
    disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]}`;
}
