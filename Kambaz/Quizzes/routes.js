import * as dao from "./dao.js";
export default function QuizRoutes(app) {
  app.get("/api/courses/:cid/quizzes", async (req, res) =>
    res.json(await dao.findQuizzesForCourse(req.params.cid)));
  app.post("/api/courses/:cid/quizzes", async (req, res) => {
    const quiz = await dao.createQuiz({ ...req.body, course: req.params.cid });
    res.json(quiz);
  });
  app.get("/api/quizzes/:qid", async (req, res) => res.json(await dao.findQuizById(req.params.qid)));
  app.put("/api/quizzes/:qid", async (req, res) => {
    await dao.updateQuiz(req.params.qid, req.body);
    res.json(await dao.findQuizById(req.params.qid));
  });
  app.delete("/api/quizzes/:qid", async (req, res) => { await dao.deleteQuiz(req.params.qid); res.sendStatus(204); });
  app.put("/api/quizzes/:qid/publish", async (req, res) => {
    await dao.publishQuiz(req.params.qid, req.body.published);
    res.json(await dao.findQuizById(req.params.qid));
  });
}
