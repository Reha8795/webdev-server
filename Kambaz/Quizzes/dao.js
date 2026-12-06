import model from "./model.js";
const recomputePoints = (quiz) => {
  if (quiz.questions) quiz.points = quiz.questions.reduce((sum, q) => sum + (q.points || 0), 0);
  return quiz;
};
export const createQuiz = (quiz) => { delete quiz._id; return model.create(quiz); };
export const findQuizzesForCourse = (course) => model.find({ course });
export const findQuizById = (id) => model.findById(id);
export const updateQuiz = async (id, quiz) => {
  recomputePoints(quiz);
  return model.updateOne({ _id: id }, { $set: quiz });
};
export const deleteQuiz = (id) => model.deleteOne({ _id: id });
export const publishQuiz = (id, published) => model.updateOne({ _id: id }, { $set: { published } });
