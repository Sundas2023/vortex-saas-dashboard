"use client";
import Link from "next/link";
import { LayoutDashboard, Users, Settings } from "lucide-react";
import ThemeToggle from "./ThemeToggle"; //  Import Button

export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/" },
    { name: "Users", icon: Users, href: "/users" },
    { name: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex h-full w-64 flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5 transition-transform md:translate-x-0 -translate-x-full">
      {/* Logo Section */}
      <div className="flex h-12 items-center px-2 font-bold text-xl text-blue-600 dark:text-blue-400">
        SaaS Admin
      </div>

     
      <nav className="mt-6 flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50 transition-colors"
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

     
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <ThemeToggle />
      </div>
    </aside>
  );
}