import model from "./model.js";
const DEFAULTS = ["hw1","hw2","hw3","project","exam","logistics","other","office_hours"];
export const findFoldersForCourse = async (course) => {
  let folders = await model.find({ course });
  if (folders.length === 0) {
    await model.insertMany(DEFAULTS.map((name) => ({ course, name })));
    folders = await model.find({ course });
  }
  return folders;
};
export const createFolder = (course, name) => model.create({ course, name });
export const updateFolder = (id, name) => model.updateOne({ _id: id }, { $set: { name } });
export const deleteFolder = (id) => model.deleteOne({ _id: id });
