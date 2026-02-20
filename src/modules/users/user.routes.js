import { Router } from "express";
import {
  signup,
  findByEmail,
  getById,
  updateOrCreate,
} from "./user.controller.js";

const router = Router();

router.post("/signup", signup);
router.get("/by-email", findByEmail);
router.get("/:id", getById);
router.put("/:id", updateOrCreate);

export{ router as userRoutes };
