import {
  getAllStatus,
  getAllTags,
  getTodoData,
  postTodoData,
  deleteTodoData,
  patchTodoService
} from "../services/todoServices.js";

export const getStatus = async (req, res) => {
  try {
    const Status = await getAllStatus();
    res.status(200).json(Status);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const gettags = async (req, res) => {
  try {
    const Tag = await getAllTags();
    res.status(200).json(Tag);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const postTodo = async (req, res) => {
  try {
    const { title, tag, status } = req.body;

    const todoData = await postTodoData(title, tag, status);

    res.status(201).json({
      message: "Todo added successfully",
      data: todoData,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTodo = async (req, res) => {
  try {
    const { search, tag, status } = req.query;

    const todoData = await getTodoData(search, tag, status);
    res.status(200).json({
      message: "Data fecthed successfully",
      data: todoData,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteTodoData(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await patchTodoService(id, req.body);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
