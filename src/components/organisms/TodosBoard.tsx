import TodoFooter from "@/components/organisms/TodoFooter";
import TodoList from "@/components/organisms/TodoList";
import TodoForm from "@/components/molecules/TodoForm";
import type { TodoColor } from "@/constants/colors";
import type { TodoFilter, Todo } from "@/types/TodoAppState.type";

type TodosBoardProps = {
  todos: Todo[];
  remaining: number;
  status: TodoFilter["status"];
  selectedColors: TodoColor[];
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
  onTodoColorChange: (id: number, color: TodoColor | "") => void;
  onStatusChange: (status: TodoFilter["status"]) => void;
  onToggleColor: (color: TodoColor) => void;
  onMarkAllCompleted: () => void;
  onClearCompleted: () => void;
};

const TodosBoard = ({
  todos,
  remaining,
  status,
  selectedColors,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onTodoColorChange,
  onStatusChange,
  onToggleColor,
  onMarkAllCompleted,
  onClearCompleted,
}: TodosBoardProps) => (
  <section className="flex min-h-116.25 w-full max-w-160 flex-col border border-gray-200 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
    <TodoForm onAdd={onAddTodo} />
    <TodoList
      todos={todos}
      onToggle={onToggleTodo}
      onDelete={onDeleteTodo}
      onColorChange={onTodoColorChange}
    />
    <TodoFooter
      remaining={remaining}
      status={status}
      selectedColors={selectedColors}
      onStatusChange={onStatusChange}
      onToggleColor={onToggleColor}
      onMarkAllCompleted={onMarkAllCompleted}
      onClearCompleted={onClearCompleted}
    />
  </section>
);

export default TodosBoard;
