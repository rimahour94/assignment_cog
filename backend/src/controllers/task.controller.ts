import { Request, Response } from "express";
import { v4 as uuid } from "uuid";
import { tasks } from "../store/store";
import { taskSchema } from "../validations/validation";

export const getTasks = (req: Request, res: Response) => {
  return res.json({
    success: true,
    data: tasks,
  });
};

export const createTask = (req: Request, res: Response) => {
  const data = taskSchema.safeParse(req.body);
  if (!data.success) {
    return res.status(400).json({
      success: false,
      errors: data.error.message,
    });
  }
  const filteredData =
    tasks.length > 0
      ? tasks.filter((t) => t.title.includes(data.data.title))
      : [];

  if (filteredData.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Task with the same title already exists",
    });
  }
  const task = {
    id: uuid(),
    description: data.data.description || "",
    ...data.data,
  };
  tasks.push(task);
  return res.status(201).json({
    success: true,
    data: task,
  });
};

export const deleteTask = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }
  tasks.splice(index, 1);
  return res.json({
    success: true,
    message: "Task Deleted successfully",
  });
};
