import { Router } from "express";
import {
  deleteTask,
  createTask,
  getTasks,
} from "../controllers/task.controller";
import { verifyDeleteHeader } from "../middleware/delete.middleware";

const router = Router();

router.get("/", getTasks);
router.post("/", createTask);
router.delete("/:id", verifyDeleteHeader, deleteTask);

export default router;
