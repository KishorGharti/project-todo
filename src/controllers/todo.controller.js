import Todo from '../models/todo.model.js'; // Model name capitalized
import { ApiError } from '../utils/api.errors.js';
import { errorMiddleware } from '../middlewares/error.middleware.js';




export const addTodo = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    // req.user is set by authMiddleware
    const newTodo = new Todo({
      title,
      description,
      user: req.user.userId
    });

    const savedTodo = await newTodo.save();

    res.status(201).json(savedTodo);

  } catch (err) {
    next(err)
  }
  
};
//Fetch Todo
export const getTodo = async (req, res, next) => {
  try {
    const todos = await Todo.find({ user: req.user.userId });
    res.status(200).json(todos);
  } catch (err) {
    next(err)
  }
};

//Update Todo
export const updateTodo = async (req, res, next) => {
  try {
    const { todoId } = req.params;//req.params ley id linxa url baata
    const todo = await Todo.findById(todoId);
    if (!todo)  throw new ApiError(401,"Todo not found")

    if (todo.user.toString() !== req.user.userId)
       throw new ApiError(403,"Not Allowed")

    const { title, description, completed } = req.body;
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    const updatedTodo = await todo.save();
    res.status(200).json(updatedTodo);
  } catch (err) {
    next(err)
  }
};

// Delete Todo
export const deleteTodo = async (req, res, next) => {
  try {
    const { todoId } = req.params;
    const todo = await Todo.findById(todoId);
    if (!todo)  throw new ApiError(403,"Todo not found")

    if (todo.user.toString() !== req.user.userId)
       throw new ApiError(403,"Not Allowed")

    await todo.deleteOne();
    res.status(200).json({ message: 'Todo deleted' });
  } catch (err) {
    next(err)
  }
};






















