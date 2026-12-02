import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "icon";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "rounded bg-[#2563eb] px-3 py-1.5 text-xs font-bold text-white shadow hover:bg-blue-700",
  icon: "text-red-400 transition-colors hover:text-red-600",
};

const Button = ({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={`${VARIANT_CLASSES[variant]} ${className}`.trim()}
    {...props}
  />
);

export default Button;
