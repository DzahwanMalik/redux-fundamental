import ActionsPanel from "@/components/molecules/ActionsPanel";
import ColorFilter from "@/components/molecules/ColorFilter";
import RemainingTodos from "@/components/molecules/RemainingTodos";
import StatusFilter from "@/components/molecules/StatusFilter";
import type { TodoColor } from "@/constants/colors";
import type { TodoFilter } from "@/types/TodoAppState.type";

type TodoFooterProps = {
  remaining: number;
  status: TodoFilter["status"];
  selectedColors: TodoColor[];
  onStatusChange: (status: TodoFilter["status"]) => void;
  onToggleColor: (color: TodoColor) => void;
  onMarkAllCompleted: () => void;
  onClearCompleted: () => void;
};

const TodoFooter = ({
  remaining,
  status,
  selectedColors,
  onStatusChange,
  onToggleColor,
  onMarkAllCompleted,
  onClearCompleted,
}: TodoFooterProps) => (
  <footer className="grid grid-cols-4 gap-2 border-t border-gray-200 px-4 py-3">
    <ActionsPanel
      onMarkAllCompleted={onMarkAllCompleted}
      onClearCompleted={onClearCompleted}
    />
    <RemainingTodos remaining={remaining} />
    <StatusFilter status={status} onStatusChange={onStatusChange} />
    <ColorFilter
      selectedColors={selectedColors}
      onToggleColor={onToggleColor}
    />
  </footer>
);

export default TodoFooter;
