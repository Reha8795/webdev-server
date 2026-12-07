import * as dao from "./dao.js";
export default function EnrollmentRoutes(app) {
  app.post("/api/users/:uid/courses/:cid", async (req, res) => {
    const enrollment = await dao.enrollUserInCourse(req.params.uid, req.params.cid);
    res.json(enrollment);
  });
  app.delete("/api/users/:uid/courses/:cid", async (req, res) => {
    await dao.unenrollUserFromCourse(req.params.uid, req.params.cid);
    res.sendStatus(200);
  });
  app.get("/api/users/:uid/enrollments", async (req, res) =>
    res.json(await dao.findEnrollmentsForUser(req.params.uid)));
  app.get("/api/courses/:cid/users", async (req, res) =>
    res.json(await dao.findEnrolledUsers(req.params.cid)));
}
