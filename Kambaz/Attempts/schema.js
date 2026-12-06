import mongoose from "mongoose";
const schema = new mongoose.Schema({
  quiz: { type: String, required: true },
  user: { type: String, required: true },
  course: String,
  answers: [{ questionId: String, answer: mongoose.Schema.Types.Mixed, correct: Boolean }],
  score: { type: Number, default: 0 },
  attemptNumber: { type: Number, default: 1 },
}, { collection: "attempts", timestamps: true });
export default schema;
