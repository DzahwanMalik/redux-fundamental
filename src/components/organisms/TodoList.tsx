import TodoItem from "@/components/molecules/TodoItem";
import type { TodoColor } from "@/constants/colors";
import type { Todo } from "@/types/TodoAppState.type";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onColorChange: (id: number, color: TodoColor | "") => void;
};

const TodoList = ({
  todos,
  onToggle,
  onDelete,
  onColorChange,
}: TodoListProps) => (
  <ul className="flex-1">
    {todos.map((todo) => (
      <TodoItem
        key={todo.id}
        todo={todo}
        onToggle={onToggle}
        onDelete={onDelete}
        onColorChange={onColorChange}
      />
    ))}
  </ul>
);

export default TodoList;
