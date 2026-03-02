import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo.js";
import authRoutes from "./routes/auth.routes.js";
import { authenticate } from "./middleware/auth.middleware.js";
import { authorize } from "./middleware/role.middleware.js";
import eventRoutes from "./routes/event.routes.js";



export function createServer() {
  const app = express();

  console.log("[server] registering middleware: cors, json, urlencoded");
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  console.log("[server] registering route: /api/ping");
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  console.log("[server] registering route: /api/demo");
  app.get("/api/demo", handleDemo);

  console.log("[server] registering route: /api/auth");
  app.use("/api/auth", authRoutes);

  console.log("[server] registering route: /api/protected");
  app.get("/api/protected", authenticate, (req, res) => {
    res.json({
      message: "You are authenticated!",
      user: (req as any).user,
    });
  });
  console.log("[server] registering route: /api/organizer-only");
app.get(
  "/api/organizer-only",
  authenticate,
  authorize(["ORGANIZER"]),
  (req, res) => {
    res.json({ message: "Organizer access granted" });
  }
);
console.log("[server] registering route: /api/events");
app.use("/api/events", eventRoutes);



  return app;
}
