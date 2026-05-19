import { useEffect, useMemo, useState } from "react";

import SearchBar from "../components/Searchbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

import { useAppDispatch, useAppSelector } from "../hooks/redux";

import { fetchTasks, deleteTask } from "../store/taskSlice";

const Dashboard = () => {
  const dispatch = useAppDispatch();

  const { tasks, loading } = useAppSelector((state) =>{
    console.log(state);
    
    return state.tasks});

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, tasks]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Team Task Management Hub</h1>
        </div>

        {/* Task Form */}
        <TaskForm />

        {/* Search */}
        <SearchBar value={search} handleChange={setSearch} />

        {/* Tasks */}
        {loading ? (
          <p className="text-lg font-medium">Loading tasks...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                handleDelete={(id) => dispatch(deleteTask(id))}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
