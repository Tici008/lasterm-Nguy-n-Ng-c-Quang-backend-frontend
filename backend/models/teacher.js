import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
  },
  isActive: Boolean,
  isDeleted: Boolean,
  code: String,
  startDate: Date,
  endDate: Date,
  teacherPositionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TeacherPositions",
  },
  degrees: {
    typeOfDeg: String,
    school: String,
    major: String,
    year: Number,
    isGraduated: Boolean,
  },
});
const TeacherModel = mongoose.model("Teachers", teacherSchema);
export default TeacherModel;
