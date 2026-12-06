import model from "./model.js";
export const createPost = (post) => { delete post._id; return model.create(post); };
export const findPostsForCourse = (course) => model.find({ course }).sort({ createdAt: -1 });
export const findPostById = (id) => model.findById(id);
export const updatePost = (id, post) => { const p = { ...post }; delete p._id; return model.updateOne({ _id: id }, { $set: p }); };
export const deletePost = (id) => model.deleteOne({ _id: id });
export const incrementViews = (id) => model.updateOne({ _id: id }, { $inc: { views: 1 } });
