import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  type: { type: String, enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_BLANK"], default: "MULTIPLE_CHOICE" },
  title: { type: String, default: "New Question" },
  points: { type: Number, default: 1 },
  question: { type: String, default: "" },
  choices: [{ text: String, correct: Boolean }],
  trueFalseAnswer: { type: Boolean, default: true },
  possibleAnswers: [String],
});

const schema = new mongoose.Schema({
  title: { type: String, default: "New Quiz" },
  description: { type: String, default: "" },
  course: { type: String, required: true },
  quizType: { type: String, enum: ["Graded Quiz", "Practice Quiz", "Graded Survey", "Ungraded Survey"], default: "Graded Quiz" },
  points: { type: Number, default: 0 },
  assignmentGroup: { type: String, enum: ["Quizzes", "Exams", "Assignments", "Project"], default: "Quizzes" },
  shuffleAnswers: { type: Boolean, default: true },
  timeLimit: { type: Number, default: 20 },
  multipleAttempts: { type: Boolean, default: false },
  howManyAttempts: { type: Number, default: 1 },
  showCorrectAnswers: { type: String, default: "" },
  accessCode: { type: String, default: "" },
  oneQuestionAtATime: { type: Boolean, default: true },
  webcamRequired: { type: Boolean, default: false },
  lockQuestionsAfterAnswering: { type: Boolean, default: false },
  dueDate: String, availableDate: String, untilDate: String,
  published: { type: Boolean, default: false },
  questions: [questionSchema],
}, { collection: "quizzes", timestamps: true });
export default schema;
