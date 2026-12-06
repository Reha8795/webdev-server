import * as dao from "./dao.js";
import * as enrollmentsDao from "../Enrollments/dao.js";
export default function CourseRoutes(app) {
  // Courses for the current user (faculty -> authored, student -> enrolled)
  app.get("/api/courses", async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.json(await dao.findAllCourses()); return; }
    if (currentUser.role === "FACULTY") {
      res.json(await dao.findCoursesByAuthor(currentUser._id));
    } else {
      res.json(await enrollmentsDao.findCoursesForUser(currentUser._id));
    }
  });
  app.get("/api/courses/all", async (req, res) => res.json(await dao.findAllCourses()));
  app.post("/api/courses", async (req, res) => {
    const currentUser = req.session["currentUser"];
    const course = await dao.createCourse({ ...req.body, author: currentUser?._id });
    if (currentUser) await enrollmentsDao.enrollUserInCourse(currentUser._id, course._id.toString());
    res.json(course);
  });
  app.get("/api/courses/:cid", async (req, res) => res.json(await dao.findCourseById(req.params.cid)));
  app.put("/api/courses/:cid", async (req, res) => { await dao.updateCourse(req.params.cid, req.body); res.sendStatus(204); });
  app.delete("/api/courses/:cid", async (req, res) => { await dao.deleteCourse(req.params.cid); res.sendStatus(204); });
}
