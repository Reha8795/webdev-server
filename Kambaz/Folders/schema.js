import mongoose from "mongoose";
const schema = new mongoose.Schema({
  course: { type: String, required: true },
  name: { type: String, required: true },
}, { collection: "folders", timestamps: true });
export default schema;
