import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import session from "express-session";
import MongoStore from "connect-mongo";
import Lab5 from "./Lab5.js";
import AccountRoutes from "./Kambaz/Account/routes.js";
import CourseRoutes from "./Kambaz/Courses/routes.js";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes.js";
import QuizRoutes from "./Kambaz/Quizzes/routes.js";
import AttemptRoutes from "./Kambaz/Attempts/routes.js";
import FolderRoutes from "./Kambaz/Folders/routes.js";
import PostRoutes from "./Kambaz/Posts/routes.js";
import Lab6Routes from "./Kambaz/Lab6/routes.js";

const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING || process.env.MONGO_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
mongoose.connect(CONNECTION_STRING)
  .then(() => console.log("MongoDB connected"))
  .catch((e) => console.error("MongoDB connection error:", e.message));

const app = express();
app.use(cors({ credentials: true, origin: (origin, cb) => cb(null, true) }));
app.use(express.json());

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz secret",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: CONNECTION_STRING }),
};
if (process.env.NODE_ENV !== "development") {
  app.set("trust proxy", 1);
  sessionOptions.proxy = true;
  sessionOptions.cookie = { sameSite: "none", secure: true };
}
app.use(session(sessionOptions));

app.get("/", (req, res) => res.send("Kambaz server is running. Quizzes API ready."));
Lab5(app);
AccountRoutes(app);
CourseRoutes(app);
EnrollmentRoutes(app);
QuizRoutes(app);
AttemptRoutes(app);
FolderRoutes(app);
PostRoutes(app);
Lab6Routes(app);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
