import { Router } from "express";
import {
  getStatus,
  gettags,
  getTodo,
  postTodo,
  deleteTodo,
  updateTodo,
} from "../controllers/todoController.js";

const todoRoutes = Router();

todoRoutes.get("/todos", getTodo);
todoRoutes.post("/todos", postTodo);
todoRoutes.get("/status", getStatus);
todoRoutes.get("/tags", gettags);
todoRoutes.delete("/todos/:id", deleteTodo);
todoRoutes.patch("/todos/:id", updateTodo);

export default todoRoutes;
