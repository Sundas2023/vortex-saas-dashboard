"use client";

import { useApp } from "../context/AppContext";
import { useState } from "react";
import { Lock, AlertCircle, ArrowRight, Sparkles } from "lucide-react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const CORRECT_EMAIL = "admin@saas.com";
  const CORRECT_PASSWORD = "password123";

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
      login();
    } else {
      setError("Invalid credentials. Please double check.");
    }
  };

 
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
        
     
        <div className="hidden lg:flex lg:w-1/2 bg-indigo-950 relative flex-col justify-between p-12 overflow-hidden border-r border-indigo-900/30">
    
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-[100px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-violet-500/20 blur-[120px]" />
          
          <div className="relative z-10 flex items-center gap-2 text-white font-bold text-xl tracking-tight">
            <div className="h-8 w-8 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center shadow-lg">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span>Vortex<span className="text-indigo-400">SaaS</span></span>
          </div>

          <div className="relative z-10 space-y-4 max-w-md">
            <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
              Manage your digital architecture effortlessly.
            </h1>
            <p className="text-indigo-200/70 text-sm leading-relaxed">
              Experience the next generation of predictive data management, interactive user analytics, and live synchronization frameworks.
            </p>
          </div>

          <div className="relative z-10 text-xs text-indigo-400/50 font-medium">
            © 2026 Vortex Platform Systems. All rights reserved.
          </div>
        </div>

        
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        
          <div className="lg:hidden absolute top-0 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-md w-full space-y-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800/80 p-8 sm:p-10 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none transition-all duration-300">
            
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                Welcome Back
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Enter your administrative tokens to access your workspace.
              </p>
            </div>

         
            {error && (
              <div className="flex items-center gap-3 p-3 text-sm text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-xl transition-all duration-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            <form onSubmit={handleSignIn} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-gray-400 dark:text-gray-500 tracking-wider">
                  Admin Email
                </label>
                <input
                  type="email"
                  placeholder="admin@saas.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:bg-white dark:focus:bg-gray-900 transition-all duration-200 shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-gray-400 dark:text-gray-500 tracking-wider">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:bg-white dark:focus:bg-gray-900 transition-all duration-200 shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform active:scale-[0.98] cursor-pointer shadow-md shadow-indigo-600/10"
              >
                <span>Authorize & Enter</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            
            <div className="pt-2 text-center">
              <span className="text-xs text-gray-400 dark:text-gray-500">
                Default Credentials: <code className="bg-gray-100 dark:bg-gray-950 px-1.5 py-0.5 rounded font-mono text-indigo-500 text-[11px]">admin@saas.com</code> / <code className="bg-gray-100 dark:bg-gray-950 px-1.5 py-0.5 rounded font-mono text-indigo-500 text-[11px]">password123</code>
              </span>
            </div>
            
          </div>
        </div>
        
      </div>
    );
  }

  
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 md:pl-64 pt-16 p-6 transition-all duration-200">
          {children}
        </main>
      </div>
    </div>
  );
}