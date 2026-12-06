import * as dao from "./dao.js";
function visible(post, user) {
  if (!user) return post.postTo === "CLASS";
  if (user.role === "FACULTY") return true;
  if (post.author === user._id) return true;
  if (post.postTo === "CLASS") return true;
  return (post.visibleTo || []).includes(user._id);
}
export default function PostRoutes(app) {
  app.get("/api/courses/:cid/posts", async (req, res) => {
    const user = req.session["currentUser"];
    const all = await dao.findPostsForCourse(req.params.cid);
    res.json(all.filter((p) => visible(p, user)));
  });
  app.post("/api/courses/:cid/posts", async (req, res) => {
    const user = req.session["currentUser"];
    const post = await dao.createPost({
      ...req.body, course: req.params.cid,
      author: user?._id, authorName: user ? `${user.firstName || user.username}` : "Unknown",
      authorRole: user?.role || "STUDENT",
    });
    res.json(post);
  });
  app.get("/api/posts/:pid", async (req, res) => { await dao.incrementViews(req.params.pid); res.json(await dao.findPostById(req.params.pid)); });
  app.put("/api/posts/:pid", async (req, res) => { await dao.updatePost(req.params.pid, req.body); res.json(await dao.findPostById(req.params.pid)); });
  app.delete("/api/posts/:pid", async (req, res) => { await dao.deletePost(req.params.pid); res.sendStatus(204); });
}
