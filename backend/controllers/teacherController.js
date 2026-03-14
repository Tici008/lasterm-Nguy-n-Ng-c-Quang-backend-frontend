import TeacherModel from "../models/teacher.js";

//Get all teachers
export const getTeachers = async (req, res) => {
  try {
    //Pagination
    const pageNumber = parseInt(req.query.pageNumber) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const skip = (pageNumber - 1) * pageSize;

    const totalList = await TeacherModel.countDocuments({ isDeleted: false });
    const totalPage = Math.ceil(totalList / pageSize);

    const teacherList = await TeacherModel.find({ isDeleted: false })
      .populate("userId", "name email phone address ")
      .populate("teacherPositionId", "name")
      .skip(skip)
      .limit(pageSize);

    const data = {
      totalList,
      totalPage,
      currentPage: pageNumber,
      teacherList: teacherList,
    };

    res.status(200).send({ message: "Get teachers successfully", data: data });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Opps! Something went wrong", error: error.message });
  }
};

//Create a teacher
export const createTeacher = async (req, res) => {
  try {
    //generate unique code
    const generateCode = async (prefix) => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      while (true) {
        const random = Array.from(
          { length: 6 },
          () => chars[Math.floor(Math.random() * chars.length)],
        );
        const code = `${prefix} - ${random.join("")}`;

        const existingCode = await TeacherModel.findOne({ code });
        if (!existingCode) {
          return code;
        }
      }
    };

    const codeGenerated = await generateCode("TC");
    const newTeacher = { ...req.body, code: codeGenerated };

    //Create teacher
    const createdTeacher = await TeacherModel.create(newTeacher);
    res
      .status(200)
      .send({ message: "Create teacher successfully", data: createdTeacher });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Opps! Something went wrong", error: error.message });
  }
};
