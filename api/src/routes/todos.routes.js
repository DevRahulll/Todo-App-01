import express from "express";
import { authUser } from "../middleware/auth.middleware.js";
import { createTodo, deleteSingleTodo, getAllTodo, getSingleTodo, toggleTodo } from "../controllers/todos.controller.js";

const todosRouter = express.Router();

todosRouter.post("/", authUser, createTodo);
todosRouter.get("/",authUser,getAllTodo);
todosRouter.get("/:id",authUser, getSingleTodo);
todosRouter.delete("/:id",authUser, deleteSingleTodo);
todosRouter.patch("/:id",authUser, toggleTodo);


export default todosRouter;
