import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title: { type: String, default: "New Assignment" },
  description: String,
  course: { type: String, required: true },
  points: { type: Number, default: 100 },
  dueDate: String, availableFrom: String, availableUntil: String,
}, { collection: "assignments", timestamps: true });
export default schema;
