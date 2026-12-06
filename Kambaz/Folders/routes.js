import * as dao from "./dao.js";
export default function FolderRoutes(app) {
  app.get("/api/courses/:cid/folders", async (req, res) => res.json(await dao.findFoldersForCourse(req.params.cid)));
  app.post("/api/courses/:cid/folders", async (req, res) => res.json(await dao.createFolder(req.params.cid, req.body.name)));
  app.put("/api/folders/:fid", async (req, res) => { await dao.updateFolder(req.params.fid, req.body.name); res.sendStatus(204); });
  app.delete("/api/folders/:fid", async (req, res) => { await dao.deleteFolder(req.params.fid); res.sendStatus(204); });
}
