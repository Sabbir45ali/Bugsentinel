import { Router } from "express";
import { checkDatabase } from "../db.js";

const router = Router();

router.get("/", async (_req, res) => {
  const dbOk = await checkDatabase();

  res.status(dbOk ? 200 : 503).json({
    success: dbOk,
    data: {
      status: dbOk ? "ok" : "degraded",
      service: "BugSentinel API",
      version: "0.1.0",
      database: dbOk ? "connected" : "disconnected",
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;