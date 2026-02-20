import express from "express";
import sequelize, { connectDB } from "./DB/connection.js";

import {userRoutes} from "./modules/users/user.routes.js";
import postRoutes from "./modules/posts/post.routes.js";
import commentRoutes from "./modules/comments/comment.routes.js";

const app = express();
app.use(express.json());
connectDB();

// routes
app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);
const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("DB Connected & Synced");
  } catch (err) {
    console.error(err);
  }
};

startServer();

app.listen(3000, () =>
  console.log("Server running on port 3000")
);
