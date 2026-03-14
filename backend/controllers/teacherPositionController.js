import TeacherPositionModel from "../models/teacherPosition.js";

//Get all teacher positions
export const getTeacherPositions = async (req, res) => {
  try {
    const teacherPositionsList = await TeacherPositionModel.find({
      isDeleted: false,
    });
    res.status(200).send({
      message: "Get teacher positions successfully",
      data: teacherPositionsList,
    });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Opps! Something went wrong", error: error.message });
  }
};

//Create a teacher position
export const createTeacherPosition = async (req, res) => {
  try {
    //generate unique code
    const generatePositionCode = async () => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      while (true) {
        const random = Array.from(
          { length: 3 },
          () => chars[Math.floor(Math.random() * chars.length)],
        );
        const code = `${random.join("")}`;

        const existingCode = await TeacherPositionModel.findOne({ code });
        if (!existingCode) {
          return code;
        }
      }
    };

    //Create teacher position
    const code = await generatePositionCode();
    const newTeacherPosition = { ...req.body, code };
    const createdTeacherPosition =
      await TeacherPositionModel.create(newTeacherPosition);
    res.status(200).send({
      message: "Create teacher position successfully",
      data: createdTeacherPosition,
    });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Opps! Something went wrong", error: error.message });
  }
};
