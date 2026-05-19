import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/axios";
import type { Task } from "../types/types";

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const res = await api.get("/tasks");
  return res.data;
});

export const createTask = createAsyncThunk(
  "tasks/create",
  async (task: Omit<Task, "id">, { dispatch }) => {
    await api.post("/tasks", task);
    dispatch(fetchTasks());
  },
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id: string, { dispatch }) => {
    await api.delete(`tasks/${id}`);
    dispatch(fetchTasks());
  },
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch tasks";
      });
  },
});

export default taskSlice.reducer;
