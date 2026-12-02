import {
  COLORS,
  COLOR_STYLES,
  type TodoColor,
} from "@/constants/colors";

type ColorSelectProps = {
  value: TodoColor | "";
  onChange: (color: TodoColor | "") => void;
};

const ColorSelect = ({ value, onChange }: ColorSelectProps) => (
  <select
    value={value}
    onChange={(event) => onChange(event.target.value as TodoColor | "")}
    aria-label="Todo color"
    className={`h-6 w-18.5 cursor-pointer border border-gray-300 bg-white px-1 text-xs font-bold focus:outline-none ${
      value ? COLOR_STYLES[value].text : "text-gray-600"
    }`}
  >
    <option value=""></option>
    {COLORS.map((color) => (
      <option key={color} value={color}>
        {COLOR_STYLES[color].label}
      </option>
    ))}
  </select>
);

export default ColorSelect;
