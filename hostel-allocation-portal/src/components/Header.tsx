"use client";

import { Bell, User, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function Header() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div />
      <div className="flex items-center gap-4">
        <Bell className="text-gray-500" />
        <User className="text-gray-500" />
        <button onClick={handleLogout}>
          <LogOut className="text-gray-500" />
        </button>
      </div>
    </header>
  );
}
