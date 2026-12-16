import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { connection } from "next/server";

export async function getCurrentUser() {

  await connection();

  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  return verifyToken(token);
}