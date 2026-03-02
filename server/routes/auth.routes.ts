import { Router } from "express";
import { register, login, verifyOrganizer } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

// ADMIN verify organizer
router.put(
  "/verify/:id",
  authenticate,
  authorize(["ADMIN"]),
  verifyOrganizer
);

export default router;
