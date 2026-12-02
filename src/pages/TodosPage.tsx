import TodosBoard from "@/components/organisms/TodosBoard";
import TodosTemplate from "@/components/templates/TodosTemplate";
import type { TodoColor } from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/hooks";
import type { TodoFilter } from "@/types/TodoAppState.type";

const TodosPage = () => {
  const dispatch = useAppDispatch();
  const todos = useAppSelector((state) => state.todos);
  const filters = useAppSelector((state) => state.filters);

  const visibleTodos = todos.filter((todo) => {
    const statusMatches =
      filters.status === "All" ||
      (filters.status === "Active" && !todo.completed) ||
      (filters.status === "Completed" && todo.completed);

    const colorMatches =
      filters.colors.length === 0 ||
      (todo.color !== undefined && filters.colors.includes(todo.color));

    return statusMatches && colorMatches;
  });

  const remaining = todos.filter((todo) => !todo.completed).length;

  const addTodo = (text: string) =>
    dispatch({ type: "todos/todoAdded", payload: text });

  const toggleTodo = (id: number) =>
    dispatch({ type: "todos/todoToggled", payload: id });

  const deleteTodo = (id: number) =>
    dispatch({ type: "todos/todoDeleted", payload: id });

  const setTodoColor = (id: number, color: TodoColor | "") =>
    dispatch({ type: "todos/colorSelected", payload: [id, color] });

  const markAllCompleted = () => dispatch({ type: "todos/allCompleted" });

  const clearCompleted = () => dispatch({ type: "todos/completedCleared" });

  const changeStatus = (status: TodoFilter["status"]) =>
    dispatch({ type: "filters/statusFilterChanged", payload: status });

  const toggleColor = (color: TodoColor) =>
    dispatch({ type: "filters/colorFilterChanged", payload: color });

  return (
    <TodosTemplate>
      <TodosBoard
        todos={visibleTodos}
        remaining={remaining}
        status={filters.status}
        selectedColors={filters.colors}
        onAddTodo={addTodo}
        onToggleTodo={toggleTodo}
        onDeleteTodo={deleteTodo}
        onTodoColorChange={setTodoColor}
        onStatusChange={changeStatus}
        onToggleColor={toggleColor}
        onMarkAllCompleted={markAllCompleted}
        onClearCompleted={clearCompleted}
      />
    </TodosTemplate>
  );
};

export default TodosPage;
