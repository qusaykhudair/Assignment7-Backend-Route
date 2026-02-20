import { Router } from "express";
import {
  addPost,
  removePost,
  postDetails,
  postCommentCount,
} from "./posts.controller.js";

const router = Router();

router.post("/addPost", addPost);
router.delete("/:postId", removePost);
router.get("/details", postDetails);
router.get("/comment-count", postCommentCount);

export default router;
