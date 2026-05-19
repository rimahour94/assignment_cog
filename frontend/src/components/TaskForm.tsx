import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema } from "../schema/schema";
import type { TaskFormData } from "../schema/schema";
import { useAppDispatch } from "../hooks/redux";
import { createTask } from "../store/taskSlice";

const TaskForm = () => {
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      priority: "MEDIUM",
      status: "TODO",
    },
  });
  watch("description");
  const onSubmit = (data: TaskFormData) => {
    dispatch(createTask({ ...data, description: data.description ?? "" }));
    reset();
  };

  return (
    <form
      autoComplete="off"
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-2xl shadow-md space-y-4"
    >
      {/* Title */}
      <div>
        <input
          {...register("title")}
          placeholder="Enter task title"
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
        />

        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <textarea
          {...register("description")}
          placeholder="Enter task description"
          rows={4}
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Priority */}
        <div>
          <select
            {...register("priority")}
            className="w-full border border-gray-300 rounded-lg p-3"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <select
            {...register("status")}
            className="w-full border border-gray-300 rounded-lg p-3"
          >
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-black text-white px-5 py-3 rounded-xl hover:opacity-90 transition"
      >
        Create Task
      </button>
    </form>
  );
};

export default TaskForm;
