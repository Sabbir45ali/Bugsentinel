import jwt from "jsonwebtoken";

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set in .env");
  return secret;
}

export function signToken(user: AuthUser): string {
  const expiresIn = (process.env.JWT_EXPIRES_IN ?? "7d") as jwt.SignOptions["expiresIn"];
  return jwt.sign({ sub: user.id, email: user.email, role: user.role }, getSecret(), { expiresIn });
}

export function verifyToken(token: string): AuthUser {
  const payload = jwt.verify(token, getSecret()) as jwt.JwtPayload;
  return { id: String(payload.sub), email: String(payload.email), role: String(payload.role) };
}