import mongoose from "mongoose";
import Todo from "./todoModel.js";

export default function Lab6Routes(app) {
  app.get("/lab6/status", (req, res) => {
    const connString = process.env.DATABASE_CONNECTION_STRING || process.env.MONGO_CONNECTION_STRING;
    res.json({
      mongo: mongoose.connection.readyState === 1,
      readyState: mongoose.connection.readyState,
      database: connString ? "configured" : "not set",
      DATABASE_CONNECTION_STRING: connString ? "configured" : "not set",
    });
  });
  // Todo CRUD
  app.get("/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    const q = completed !== undefined ? { completed: completed === "true" } : {};
    res.json(await Todo.find(q));
  });
  app.get("/lab6/todos/:id", async (req, res) => res.json(await Todo.findById(req.params.id)));
  app.post("/lab6/todos", async (req, res) => res.json(await Todo.create(req.body)));
  app.put("/lab6/todos/:id", async (req, res) => { await Todo.updateOne({ _id: req.params.id }, { $set: req.body }); res.json(await Todo.findById(req.params.id)); });
  app.delete("/lab6/todos/:id", async (req, res) => { await Todo.deleteOne({ _id: req.params.id }); res.sendStatus(200); });
}
