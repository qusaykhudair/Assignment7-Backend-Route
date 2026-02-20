import { Router } from "express";
import {
  addComments,
  editComment,
  findOrCreate,
  search,
  newest,
  details,
} from "./comment.controller.js";

const router = Router();

router.post("/addComments", addComments);
router.patch("/:commentId", editComment);
router.post("/find-or-create", findOrCreate);
router.get("/search", search);
router.get("/newest/:postId", newest);
router.get("/details/:id", details);

export default router;
