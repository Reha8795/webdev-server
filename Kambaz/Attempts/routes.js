import * as dao from "./dao.js";
import * as quizDao from "../Quizzes/dao.js";

function gradeQuiz(quiz, answers) {
  let score = 0;
  const graded = (quiz.questions || []).map((q) => {
    const ans = answers.find((a) => a.questionId === q._id.toString());
    const given = ans?.answer;
    let correct = false;
    if (q.type === "MULTIPLE_CHOICE") {
      const cc = (q.choices || []).find((c) => c.correct);
      correct = !!cc && given === cc.text;
    } else if (q.type === "TRUE_FALSE") {
      correct = given === q.trueFalseAnswer;
    } else if (q.type === "FILL_BLANK") {
      correct = (q.possibleAnswers || []).some(
        (pa) => (pa || "").trim().toLowerCase() === String(given ?? "").trim().toLowerCase());
    }
    if (correct) score += q.points || 0;
    return { questionId: q._id.toString(), answer: given, correct };
  });
  return { score, graded };
}

export default function AttemptRoutes(app) {
  app.post("/api/quizzes/:qid/attempts", async (req, res) => {
    const currentUser = req.session["currentUser"];
    const userId = currentUser?._id || req.body.user;
    const quiz = await quizDao.findQuizById(req.params.qid);
    const { score, graded } = gradeQuiz(quiz, req.body.answers || []);
    const count = await dao.countAttempts(userId, req.params.qid);
    const attempt = await dao.createAttempt({
      quiz: req.params.qid, user: userId, course: quiz.course,
      answers: graded, score, attemptNumber: count + 1,
    });
    res.json(attempt);
  });
  app.get("/api/quizzes/:qid/attempts/last", async (req, res) => {
    const currentUser = req.session["currentUser"];
    const userId = currentUser?._id || req.query.user;
    res.json(await dao.findLastAttempt(userId, req.params.qid));
  });
  app.get("/api/quizzes/:qid/attempts/count", async (req, res) => {
    const currentUser = req.session["currentUser"];
    const userId = currentUser?._id || req.query.user;
    res.json({ count: await dao.countAttempts(userId, req.params.qid) });
  });
}
