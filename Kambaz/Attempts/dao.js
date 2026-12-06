import model from "./model.js";
export const createAttempt = (attempt) => model.create(attempt);
export const findAttemptsForUserAndQuiz = (user, quiz) => model.find({ user, quiz }).sort({ attemptNumber: 1 });
export const findLastAttempt = (user, quiz) => model.findOne({ user, quiz }).sort({ attemptNumber: -1 });
export const countAttempts = (user, quiz) => model.countDocuments({ user, quiz });
