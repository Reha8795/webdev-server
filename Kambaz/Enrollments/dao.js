import model from "./model.js";
import courseModel from "../Courses/model.js";
export const enrollUserInCourse = (user, course) => model.create({ user, course });
export const unenrollUserFromCourse = (user, course) => model.deleteOne({ user, course });
export const findEnrollmentsForUser = (user) => model.find({ user });
export const findUsersForCourse = (course) => model.find({ course });
export const findCoursesForUser = async (user) => {
  const enrollments = await model.find({ user }).lean();
  const ids = enrollments.map((e) => e.course);
  return courseModel.find({ _id: { $in: ids } });
};
