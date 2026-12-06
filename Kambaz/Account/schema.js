import mongoose from "mongoose";
const schema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: String, lastName: String, email: String, dob: Date,
  role: { type: String, enum: ["STUDENT", "FACULTY", "ADMIN", "USER"], default: "STUDENT" },
  section: String, lastActivity: Date, totalActivity: String,
}, { collection: "users", timestamps: true });
export default schema;
