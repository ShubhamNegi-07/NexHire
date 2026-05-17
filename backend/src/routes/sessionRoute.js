import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import {
  createSession,
  endSession,
  getActiveSessions,
  getMyRecentSessions,
  getSessionById,
  joinSession,
  getStreamToken,
} from "../controllers/sessionController.js";

const router = express.Router();

// 1. Sabse pehle static routes (Fixed paths)
router.get("/stream-token", protectRoute, getStreamToken);
router.get("/active", protectRoute, getActiveSessions);
router.get("/my-recent", protectRoute, getMyRecentSessions);

// 2. Phir Action-based routes (POST requests)
// Inhe ID waale GET route se upar rakhein taaki collision na ho
router.post("/", protectRoute, createSession);
router.post("/:id/join", protectRoute, joinSession);
router.post("/:id/end", protectRoute, endSession); // 👈 Ise upar rakhein

// 3. Sabse niche Dynamic Data route
router.get("/:id", protectRoute, getSessionById);

export default router;