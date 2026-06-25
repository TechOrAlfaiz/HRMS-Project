"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardRootPage() {
  const router = useRouter();
  useEffect(() => { router.replace("/dashboard"); }, [router]);
  return null;
}