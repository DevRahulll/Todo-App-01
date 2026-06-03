import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors"

import router from "./routes/user.routes.js";
import todosRouter from "./routes/todos.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true,
}));

app.get("/health", (req, res) => {
  res.status(200).json("All OK");
});

//users
app.use("/api/auth", router);

//todos
app.use("/api/todos", todosRouter);

//catch-all routes
app.all("/*splat", (_req, res) => {
  res.status(404).send("Page Not Found");
});

export default app;
