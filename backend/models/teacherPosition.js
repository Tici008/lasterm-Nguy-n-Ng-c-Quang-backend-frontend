import mongoose from "mongoose";

const teacherPositionSchema = new mongoose.Schema({
  name: String,
  code: String,
  des: String,
  isActive: Boolean,
  isDeleted: Boolean,
});
const TeacherPositionModel = mongoose.model(
  "TeacherPositions",
  teacherPositionSchema,
);
export default TeacherPositionModel;
