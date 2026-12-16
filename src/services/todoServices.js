import {
  createTodo,
  findStatus,
  findTags,
  findTodo,
  removeTodo,
  patchTodoRepository,
} from "../repository/todoRepository.js";

import { checkStatusId } from "../helper/checkStatusId.js";

export const getAllStatus = async () => {
  return await findStatus();
};

export const getAllTags = async () => {
  return await findTags();
};

export const postTodoData = async (task, tag, status) => {
  const taskTitle = String(task ?? "")
    .trim()
    .toLowerCase();
  return await createTodo(taskTitle, tag, status);
};

export const getTodoData = async (search, tag, status) => {
  const searchTitle = String(search ?? "").trim();

  return await findTodo(searchTitle, tag, status);
};

export const deleteTodoData = async (id) => {
  return await removeTodo(id);
};
export const patchTodoService = async (id, data) => {
  const allowedFields = ["title", "tag", "status"];

  const updates = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updates[field] = data[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    const error = new Error("No fields provided");
    error.statusCode = 400;
    throw error;
  }

  if (updates.status !== undefined) {
    const isValid = await checkStatusId(updates.status);

    if (!isValid) {
      const error = new Error("Invalid status ID");
      error.statusCode = 400;
      throw error;
    }
  }

  return await patchTodoRepository(id, updates);
};
