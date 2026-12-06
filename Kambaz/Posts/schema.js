import mongoose from "mongoose";

const replySchema = new mongoose.Schema({
  id: String, author: String, authorName: String, text: String, createdAt: String,
}, { _id: false });

const discussionSchema = new mongoose.Schema({
  id: String, author: String, authorName: String, text: String,
  resolved: { type: Boolean, default: false }, createdAt: String,
  replies: [replySchema],
}, { _id: false });

const answerSchema = new mongoose.Schema({
  id: String, author: String, authorName: String, authorRole: String,
  text: String, createdAt: String,
}, { _id: false });

const schema = new mongoose.Schema({
  course: { type: String, required: true },
  type: { type: String, enum: ["QUESTION", "NOTE"], default: "QUESTION" },
  postTo: { type: String, enum: ["CLASS", "INDIVIDUAL"], default: "CLASS" },
  visibleTo: [String],            // userIds when INDIVIDUAL
  folders: [String],              // folder names
  summary: { type: String, required: true },
  details: { type: String, default: "" },  // rich text html
  author: String, authorName: String, authorRole: String,
  views: { type: Number, default: 0 },
  answers: [answerSchema],
  discussions: [discussionSchema],
}, { collection: "posts", timestamps: true });
export default schema;
