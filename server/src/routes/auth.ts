import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../db.js";
import { signToken } from "../lib/jwt.js";
import { requireAuth } from "../middleware/auth.js";
import { registerSchema, loginSchema, formatZodError } from "../validation/auth.js";

const router = Router();

const publicUser = (u: { id: string; name: string; email: string; role: string; createdAt: Date }) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  role: u.role,
  createdAt: u.createdAt,
});

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Invalid input", details: formatZodError(parsed.error) },
    });
  }
  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({
      success: false,
      error: { code: "EMAIL_TAKEN", message: "An account with this email already exists" },
    });
  }

  // First user of the platform becomes ADMIN
  const isFirstUser = (await prisma.user.count()) === 0;
  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, passwordHash, role: isFirstUser ? "ADMIN" : "TESTER" },
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return res.status(201).json({ success: true, data: { token, user: publicUser(user) } });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Invalid input", details: formatZodError(parsed.error) },
    });
  }
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !valid) {
    // Same message for both cases, so attackers can't tell which emails exist
    return res.status(401).json({
      success: false,
      error: { code: "INVALID_CREDENTIALS", message: "Email or password is incorrect" },
    });
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return res.json({ success: true, data: { token, user: publicUser(user) } });
});

// GET /api/auth/me  (protected)
router.get("/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
  if (!user) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "User not found" } });
  }
  return res.json({ success: true, data: publicUser(user) });
});

export default router;