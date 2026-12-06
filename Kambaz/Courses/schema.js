import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name: { type: String, default: "New Course" },
  number: { type: String, default: "New Number" },
  description: { type: String, default: "New Description" },
  image: String, author: String, startDate: String, endDate: String,
}, { collection: "courses", timestamps: true });
export default schema;
