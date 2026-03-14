import express from "express";
import {
  getTeacherPositions,
  createTeacherPosition,
} from "../controllers/teacherPositionController.js";
import cors from "cors";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

const teacherPositionRouter = express.Router();

//Get all teacher positions
teacherPositionRouter.get("/", getTeacherPositions);

//Create a teacher position
teacherPositionRouter.post("/", createTeacherPosition);

export default teacherPositionRouter;
