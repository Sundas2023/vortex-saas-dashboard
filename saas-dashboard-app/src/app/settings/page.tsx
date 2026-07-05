"use client";

import { useApp } from "../../context/AppContext";
import { Save, Bell, Globe } from "lucide-react";

export default function SettingsPage() {
  const { emailAlerts, setEmailAlerts } = useApp(); 

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">System Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Configure your global SaaS platform workspace settings.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm p-6 space-y-6">
        
        {/* Email Alert Toggle */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex gap-3 items-center">
            <Bell className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Email Notifications</p>
              <p className="text-xs text-gray-400">Receive alerts and dashboard activity logs.</p>
            </div>
          </div>
          <input 
            type="checkbox" 
            checked={emailAlerts} 
            onChange={(e) => setEmailAlerts(e.target.checked)} 
            className="w-4 h-4 text-indigo-600 rounded bg-gray-100 border-gray-300 focus:ring-indigo-500 cursor-pointer"
          />
        </div>

        <div className="flex justify-end">
          <button 
            onClick={() => alert("Global configuration updated successfully!")}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" /> Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}