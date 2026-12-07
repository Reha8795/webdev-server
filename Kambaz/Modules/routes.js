import * as dao from "./dao.js";
export default function ModuleRoutes(app) {
  app.get("/api/courses/:cid/modules", async (req, res) => res.json(await dao.findModulesForCourse(req.params.cid)));
  app.post("/api/courses/:cid/modules", async (req, res) => res.json(await dao.createModule({ ...req.body, course: req.params.cid })));
  app.put("/api/modules/:mid", async (req, res) => { await dao.updateModule(req.params.mid, req.body); res.sendStatus(204); });
  app.delete("/api/modules/:mid", async (req, res) => { await dao.deleteModule(req.params.mid); res.sendStatus(204); });
}
