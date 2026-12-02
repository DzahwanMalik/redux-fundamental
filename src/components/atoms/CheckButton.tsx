import { FaCheck } from "react-icons/fa";

type CheckButtonProps = {
  completed: boolean;
  onToggle: () => void;
};

const CheckButton = ({ completed, onToggle }: CheckButtonProps) => (
  <label className="flex shrink-0 cursor-pointer">
    <input
      type="checkbox"
      checked={completed}
      onChange={onToggle}
      aria-label={completed ? "Mark as active" : "Mark as completed"}
      className="sr-only"
    />
    <span
      className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
        completed
          ? "border-green-400 bg-green-50 text-green-500"
          : "border-gray-300 text-transparent hover:border-gray-400"
      }`}
    >
      <FaCheck className="h-3.5 w-3.5" />
    </span>
  </label>
);

export default CheckButton;
