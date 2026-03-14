import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import teacherRouter from "./routers/teacherRouter.js";
import teacherPositionRouter from "./routers/teacherPositionRouter.js";
import UserModel from "./models/user.js";
import cors from "cors";

dotenv.config();

const Database_URL = process.env.DATABASE_URL;
const SECRET_KEY = process.env.SECRET_KEY;
//main
const app = express();
await app.use(express.json());
await mongoose.connect(Database_URL);

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/", (req, res) => {
  res.send("Hello world!");
});
app.post("/api/users", async (req, res) => {
  const user = req.body;
  const newUser = await UserModel.create(user);
  res.status(201).send({
    message: "User created successfully",
    data: newUser,
  });
});

app.get("/api/users", async (req, res) => {
  const users = await UserModel.find({ isDeleted: false });
  res.status(200).send({
    message: "Users retrieved successfully",
    data: users,
  });
});

app.use("/api/teachers", teacherRouter);
app.use("/api/teacher-positions", teacherPositionRouter);

app.listen(8080, () => {
  console.log("Server is running in port 8080!");
});
