import express from "express";
import {
  getTeachers,
  createTeacher,
} from "../controllers/teacherController.js";
import cors from "cors";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

const teacherRouter = express.Router();

//Get all teachers
teacherRouter.get("/", getTeachers);

//Create a teacher
teacherRouter.post("/", createTeacher);

export default teacherRouter;
