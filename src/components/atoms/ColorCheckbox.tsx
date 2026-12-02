import { FaCheck } from "react-icons/fa";
import { COLOR_STYLES, type TodoColor } from "@/constants/colors";

type ColorCheckboxProps = {
  color: TodoColor;
  checked: boolean;
  onToggle: () => void;
};

const ColorCheckbox = ({ color, checked, onToggle }: ColorCheckboxProps) => (
  <label className="flex cursor-pointer items-center gap-1.5">
    <input
      type="checkbox"
      checked={checked}
      onChange={onToggle}
      className="sr-only"
    />
    <span
      className={`flex h-3.5 w-3.5 items-center justify-center border ${
        checked
          ? `${COLOR_STYLES[color].bg} border-transparent text-white`
          : "border-gray-400 bg-white"
      }`}
    >
      {checked && <FaCheck className="h-2.5 w-2.5" />}
    </span>
    <span>{COLOR_STYLES[color].label}</span>
  </label>
);

export default ColorCheckbox;
