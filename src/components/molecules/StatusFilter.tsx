import type { TodoFilter } from "@/types/TodoAppState.type";

type StatusFilterProps = {
  status: TodoFilter["status"];
  onStatusChange: (status: TodoFilter["status"]) => void;
};

const STATUS_OPTIONS: TodoFilter["status"][] = ["All", "Active", "Completed"];

const StatusFilter = ({ status, onStatusChange }: StatusFilterProps) => (
  <div>
    <h3 className="mb-2 text-center text-xs font-bold text-gray-700">
      Filter by Status
    </h3>
    <ul className="flex flex-col items-center gap-1 text-xs text-gray-600">
      {STATUS_OPTIONS.map((option) => (
        <li key={option}>
          <button
            type="button"
            onClick={() => onStatusChange(option)}
            className={
              status === option
                ? "font-semibold text-gray-800"
                : "hover:text-gray-800"
            }
          >
            {option}
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export default StatusFilter;
