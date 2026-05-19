import type { Task } from "../types/types";

interface Props {
  task: Task;
  handleDelete: (id: string) => void;
}

const TaskCard = ({ task, handleDelete }: Props) => {
  return (
    <div className="border rounded-xl p-4 shadow-sm bg-white">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">{task.title}</h2>

        <button
          onClick={() => handleDelete(task.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>

      <p className="text-gray-600 mt-2">{task.description}</p>

      <div className="flex gap-2 mt-4">
        <span className="bg-blue-100 px-2 py-1 rounded text-sm">
          {task.priority}
        </span>

        <span className="bg-green-100 px-2 py-1 rounded text-sm">
          {task.status}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
