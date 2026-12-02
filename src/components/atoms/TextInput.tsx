import type { InputHTMLAttributes } from "react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

const TextInput = ({ className = "", ...props }: TextInputProps) => (
  <input
    className={`w-full bg-transparent text-[17px] text-gray-700 placeholder:text-gray-400 focus:outline-none ${className}`.trim()}
    {...props}
  />
);

export default TextInput;
