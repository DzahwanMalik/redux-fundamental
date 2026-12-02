import { FaTimes } from "react-icons/fa";
import Button from "@/components/atoms/Button";
import CheckButton from "@/components/atoms/CheckButton";
import ColorSelect from "@/components/atoms/ColorSelect";
import type { TodoColor } from "@/constants/colors";
import type { Todo } from "@/types/TodoAppState.type";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onColorChange: (id: number, color: TodoColor | "") => void;
};

const TodoItem = ({
  todo,
  onToggle,
  onDelete,
  onColorChange,
}: TodoItemProps) => (
  <li className="flex items-center gap-3 border-b border-gray-200 px-4 py-2">
    <CheckButton
      completed={todo.completed}
      onToggle={() => onToggle(todo.id)}
    />

    <span className="flex-1 text-[17px] text-gray-800">{todo.text}</span>

    <ColorSelect
      value={todo.color ?? ""}
      onChange={(color) => onColorChange(todo.id, color)}
    />

    <Button
      variant="icon"
      onClick={() => onDelete(todo.id)}
      aria-label="Delete todo"
    >
      <FaTimes className="h-4 w-4" />
    </Button>
  </li>
);

export default TodoItem;
