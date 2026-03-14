import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phoneNumber: String,
  address: String,
  identity: String,
  dob: Date,
  isDeleted: Boolean,
  role: {
    type: String,
    enum: ["ADMIN", "STUDENT", "TEACHER"],
    default: "STUDENT",
  },
});
const UserModel = mongoose.model("Users", userSchema);

export default UserModel;
