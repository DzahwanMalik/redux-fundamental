type RemainingTodosProps = {
  remaining: number;
};

const RemainingTodos = ({ remaining }: RemainingTodosProps) => (
  <div>
    <h3 className="mb-2 text-center text-xs font-bold text-gray-700">
      Remaining Todos
    </h3>
    <p className="text-center text-xs text-gray-600">
      {remaining} item{remaining === 1 ? "" : "s"} left
    </p>
  </div>
);

export default RemainingTodos;
