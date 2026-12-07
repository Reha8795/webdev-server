import model from "./model.js";
export const findModulesForCourse = (course) => model.find({ course });
export const createModule = (m) => { delete m._id; return model.create(m); };
export const updateModule = (id, m) => model.updateOne({ _id: id }, { $set: m });
export const deleteModule = (id) => model.deleteOne({ _id: id });
