import { getCurrentUser } from "@/lib/server-auth";
import { redirect } from "next/navigation";
import CreateProductForm from "./CreateProductForm";

export const instant = false;

export default async function CreateProductPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "farmer") {
    redirect("/products");
  }

  return (
      <CreateProductForm />
  )
}