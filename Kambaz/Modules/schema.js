import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name: { type: String, default: "New Module" },
  description: String,
  course: { type: String, required: true },
  lessons: [String],
}, { collection: "modules", timestamps: true });
export default schema;
