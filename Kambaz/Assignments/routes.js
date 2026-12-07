import * as dao from "./dao.js";
export default function AssignmentRoutes(app) {
  app.get("/api/courses/:cid/assignments", async (req, res) => res.json(await dao.findAssignmentsForCourse(req.params.cid)));
  app.post("/api/courses/:cid/assignments", async (req, res) => res.json(await dao.createAssignment({ ...req.body, course: req.params.cid })));
  app.get("/api/assignments/:aid", async (req, res) => res.json(await dao.findAssignmentById(req.params.aid)));
  app.put("/api/assignments/:aid", async (req, res) => { await dao.updateAssignment(req.params.aid, req.body); res.sendStatus(204); });
  app.delete("/api/assignments/:aid", async (req, res) => { await dao.deleteAssignment(req.params.aid); res.sendStatus(204); });
}
