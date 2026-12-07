import model from "./model.js";
import courseModel from "../Courses/model.js";
import userModel from "../Account/model.js";
export const enrollUserInCourse = (user, course) => model.create({ user, course });
export const unenrollUserFromCourse = (user, course) => model.deleteOne({ user, course });
export const findEnrollmentsForUser = (user) => model.find({ user });
export const findUsersForCourse = (course) => model.find({ course });
export const findCoursesForUser = async (user) => {
  const enrollments = await model.find({ user }).lean();
  const ids = enrollments.map((e) => e.course);
  return courseModel.find({ _id: { $in: ids } });
};

export const findEnrolledUsers = async (course) => {
  const ens = await model.find({ course }).lean();
  const ids = ens.map((e) => e.user);
  return userModel.find({ _id: { $in: ids } });
};
