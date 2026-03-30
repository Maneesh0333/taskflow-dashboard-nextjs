"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DashBoard from "./dashBoard/page";
import { Spinner } from "@/components/ui/spinner";

export default function DashBoardWrapper() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  const router = useRouter();

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.replace("/login");
    }
  }, [hasHydrated, isAuthenticated, router]);

  if (!hasHydrated) return <div className="flex-1 flex items-center justify-center"><Spinner /></div>;

  return <DashBoard />;
}
