import jwt, { JwtPayload } from "jsonwebtoken";

interface AuthUser extends JwtPayload {
  userId: string;
  name: string;
  role: "buyer" | "farmer";
}

export function verifyToken(token: string): AuthUser | null {

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string" ||
      !["buyer", "farmer"].includes(decoded.role)
    ) {
      return null;
    }

    return decoded as AuthUser;

  } catch {
    return null;
  }
}

export function getAuthUser(request: Request): AuthUser | null {
  const cookieHeader = request.headers.get("cookie");

  const token = cookieHeader
    ?.split(";")
    .find((cookie) => cookie.trim().startsWith("token="))
    ?.split("=")
    .slice(1)
    .join("=");

  if (!token) return null;

  return verifyToken(decodeURIComponent(token));
}