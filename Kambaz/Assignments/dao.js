import model from "./model.js";
export const findAssignmentsForCourse = (course) => model.find({ course });
export const findAssignmentById = (id) => model.findById(id);
export const createAssignment = (a) => { delete a._id; return model.create(a); };
export const updateAssignment = (id, a) => model.updateOne({ _id: id }, { $set: a });
export const deleteAssignment = (id) => model.deleteOne({ _id: id });
