"use client";

import { useState } from "react";
import { Bell, User, LogOut } from "lucide-react";
import Link from "next/link";
import { useApp } from "../context/AppContext"; 

export default function Topbar() {
  const { logout, emailAlerts } = useApp(); 
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const notifications = [
    { id: 1, text: "New user registered: Zainab Ahmed", time: "5m ago", unread: true },
    { id: 2, text: "Server storage reached 85%", time: "1h ago", unread: true },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-end px-6 z-40 transition-colors">
      <div className="flex items-center gap-4">
        

        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg bg-gray-50 dark:bg-gray-800 relative cursor-pointer"
          >
            <Bell className="h-5 w-5" />
            
            {emailAlerts && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-lg py-2 z-50">
              <div className="px-4 py-2 font-semibold text-sm border-b border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white">
                Notifications
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800">
                {emailAlerts ? (
                  notifications.map((n) => (
                    <div key={n.id} className="p-4 text-xs cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 bg-indigo-50/30 dark:bg-indigo-950/10">
                      <p className="text-gray-800 dark:text-gray-200 font-medium">{n.text}</p>
                      <p className="text-gray-400 mt-1">{n.time}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-xs text-center text-gray-400 dark:text-gray-500">
                    Notifications are disabled in settings.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

      
        <div className="relative">
          <button 
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
            className="flex items-center gap-2 focus:outline-none cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold shadow-sm">
              S
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-lg py-1 z-50 text-sm text-gray-700 dark:text-gray-300">
              <Link href="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800">
                <User className="h-4 w-4" /> My Profile
              </Link>
              <div className="border-t border-gray-100 dark:border-gray-800 my-1" />
             
              <button 
                onClick={() => { logout(); setShowUserMenu(false); }}
                className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 text-left cursor-pointer"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}