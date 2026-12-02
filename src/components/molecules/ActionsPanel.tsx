import Button from "@/components/atoms/Button";

type ActionsPanelProps = {
  onMarkAllCompleted: () => void;
  onClearCompleted: () => void;
};

const ActionsPanel = ({
  onMarkAllCompleted,
  onClearCompleted,
}: ActionsPanelProps) => (
  <div>
    <h3 className="mb-2 text-center text-xs font-bold text-gray-700">
      Actions
    </h3>
    <div className="flex flex-col items-start gap-2">
      <Button onClick={onMarkAllCompleted}>Mark All Completed</Button>
      <Button onClick={onClearCompleted}>Clear Completed</Button>
    </div>
  </div>
);

export default ActionsPanel;
