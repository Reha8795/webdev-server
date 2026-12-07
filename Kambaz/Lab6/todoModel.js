import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
}, { collection: "lab6_todos", timestamps: true });
export default mongoose.model("Lab6TodoModel", schema);
