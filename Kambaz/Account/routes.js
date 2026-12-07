import * as dao from "./dao.js";
export default function AccountRoutes(app) {
  const signup = async (req, res) => {
    const existing = await dao.findUserByUsername(req.body.username);
    if (existing) { res.status(400).json({ message: "Username already in use" }); return; }
    const user = await dao.createUser(req.body);
    req.session["currentUser"] = user.toObject ? user.toObject() : user;
    res.json(user);
  };
  const signin = async (req, res) => {
    const { username, password } = req.body;
    const user = await dao.findUserByCredentials(username, password);
    if (user) { req.session["currentUser"] = user.toObject ? user.toObject() : user; res.json(user); }
    else { res.status(401).json({ message: "Unable to login. Try again later." }); }
  };
  const signout = (req, res) => { req.session.destroy(() => {}); res.sendStatus(200); };
  const profile = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    res.json(currentUser);
  };
  const updateUser = async (req, res) => {
    const { userId } = req.params;
    await dao.updateUser(userId, req.body);
    const currentUser = req.session["currentUser"];
    if (currentUser && currentUser._id === userId) {
      req.session["currentUser"] = { ...currentUser, ...req.body };
    }
    res.json(req.session["currentUser"]);
  };
  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.post("/api/users/profile", profile);
  app.put("/api/users/:userId", updateUser);
  app.delete("/api/users/:userId", async (req, res) => { await dao.deleteUser(req.params.userId); res.sendStatus(200); });
  app.get("/api/users", async (req, res) => {
    const { role, name } = req.query;
    let users = await dao.findAllUsers();
    if (role) users = users.filter((u) => u.role === role);
    if (name) {
      const n = String(name).toLowerCase();
      users = users.filter((u) => (`${u.firstName || ""} ${u.lastName || ""}`).toLowerCase().includes(n));
    }
    res.json(users);
  });
  app.get("/api/users/:userId", async (req, res) => res.json(await dao.findUserById(req.params.userId)));
  app.post("/api/users", async (req, res) => {
    const user = await dao.createUser({ username: `user${Date.now()}`, password: "123", role: "STUDENT", ...req.body });
    res.json(user);
  });
}
