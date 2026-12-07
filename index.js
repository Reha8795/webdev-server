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
import ModuleRoutes from "./Kambaz/Modules/routes.js";
import AssignmentRoutes from "./Kambaz/Assignments/routes.js";
import CourseModel from "./Kambaz/Courses/model.js";
import ModuleModel from "./Kambaz/Modules/model.js";
import AssignmentModel from "./Kambaz/Assignments/model.js";

const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING || process.env.MONGO_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
async function seedKambaz() {
  try {
    const count = await CourseModel.countDocuments();
    if (count < 3) {
      const seeds = [
        { name: "Web Development", number: "CS5610", description: "React, Node, Mongo" },
        { name: "Database Management Systems", number: "CS5200", description: "SQL and NoSQL" },
        { name: "Programming Design Paradigm", number: "CS5010", description: "OOP and FP" },
      ];
      for (const c of seeds) {
        const course = await CourseModel.create(c);
        await ModuleModel.create([
          { name: "Week 1", course: course._id.toString(), lessons: ["Intro"] },
          { name: "Week 2", course: course._id.toString(), lessons: ["Deep dive"] },
        ]);
        await AssignmentModel.create([
          { title: "A1", course: course._id.toString(), points: 100 },
          { title: "A2", course: course._id.toString(), points: 100 },
        ]);
      }
      console.log("Seeded Kambaz courses/modules/assignments");
    }
  } catch (e) { console.error("Seed error:", e.message); }
}
mongoose.connect(CONNECTION_STRING)
  .then(() => { console.log("MongoDB connected"); seedKambaz(); })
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
ModuleRoutes(app);
AssignmentRoutes(app);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
