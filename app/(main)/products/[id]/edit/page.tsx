import { getCurrentUser } from "@/lib/server-auth";
import { redirect } from "next/navigation";
import EditProductForm from "./EditProductForm";

export const instant = false;

export default async function EditProductPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "farmer") {
    redirect("/products");
  }

  return <EditProductForm />;
}