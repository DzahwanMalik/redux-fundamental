import ColorCheckbox from "@/components/atoms/ColorCheckbox";
import { COLORS, type TodoColor } from "@/constants/colors";

type ColorFilterProps = {
  selectedColors: TodoColor[];
  onToggleColor: (color: TodoColor) => void;
};

const ColorFilter = ({ selectedColors, onToggleColor }: ColorFilterProps) => (
  <div>
    <h3 className="mb-2 text-center text-xs font-bold text-gray-700">
      Filter by Color
    </h3>
    <ul className="flex flex-col items-start gap-1 text-xs text-gray-700">
      {COLORS.map((color) => (
        <li key={color}>
          <ColorCheckbox
            color={color}
            checked={selectedColors.includes(color)}
            onToggle={() => onToggleColor(color)}
          />
        </li>
      ))}
    </ul>
  </div>
);

export default ColorFilter;
