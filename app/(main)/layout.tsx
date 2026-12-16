import BottomNavbar from "@/components/BottomNavbar";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<div className="h-16" />}>
        <Navbar />
      </Suspense>
      <div className="mt-15 pb-20 md:pb-0">
        {children}
      </div>
      <Suspense fallback={<div className="h-16" />}>
        <BottomNavbar />
      </Suspense>
    </div>
  );
}