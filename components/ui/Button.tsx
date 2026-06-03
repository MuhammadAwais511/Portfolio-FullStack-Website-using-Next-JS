import { type ButtonHTMLAttributes } from "react";

type BaseProps = {
  variant?: "primary" | "secondary";
  className?: string;
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    "inline-flex items-center justify-center rounded-full border px-5 py-3 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400/30";
  const styles =
    variant === "secondary"
      ? "border-(--border) bg-(--surface) text-(--text) hover:bg-(--border)"
      : "border-transparent bg-sky-500 text-white hover:bg-sky-400";

  return (
    <button className={`${base} ${styles} ${className}`} {...props} />
  );
}
