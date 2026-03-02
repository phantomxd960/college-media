import { Router } from "express";
import {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getEventStats,
} from "../controllers/event.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();

router.get("/", getEvents);

router.post("/", authenticate, authorize(["ORGANIZER"]), createEvent);

router.put("/:id", authenticate, authorize(["ORGANIZER"]), updateEvent);

router.delete("/:id", authenticate, authorize(["ORGANIZER"]), deleteEvent);

router.post("/:id/register", authenticate, authorize(["STUDENT"]), registerForEvent);

router.get("/:id/stats", authenticate, authorize(["ORGANIZER"]), getEventStats);

export default router;
