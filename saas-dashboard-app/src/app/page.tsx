"use client";

import { Sparkles, TrendingUp, Users, DollarSign, Activity, ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const stats = [
    { title: "Monthly Revenue", value: "$48,259", change: "+12.3%", icon: DollarSign, color: "from-indigo-500 to-blue-500" },
    { title: "Active Operators", value: "1,244", change: "+8.4%", icon: Users, color: "from-violet-500 to-purple-500" },
    { title: "System Load", value: "24.8ms", change: "-4.1%", icon: Activity, color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <div className="space-y-8 relative pb-12">
      {/*  Ambient Background Glow Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header Block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-widest uppercase mb-1">
            <Sparkles className="h-3.5 w-3.5" /> Workspace Overview
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Vortex Analytics Engine
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Real-time predictive telemetry and core administrative metrics dashboard.
          </p>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40 w-fit text-xs font-medium text-emerald-700 dark:text-emerald-400 shadow-sm">
          <ShieldCheck className="h-4 w-4" /> All core systems functional
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
       
        {stats.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md p-6 shadow-sm hover:-translate-y-1 hover:shadow-md hover:border-indigo-500/30 dark:hover:border-indigo-400/20 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{item.title}</p>
                  <h3 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{item.value}</h3>
                  <span className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-md ${
                    item.change.startsWith('+') ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20' : 'text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20'
                  }`}>
                    {item.change} from last month
                  </span>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-tr ${item.color} text-white shadow-md shadow-indigo-500/10`}>
                  <IconComponent className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}

        
        <div className="md:col-span-2 rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md p-6 shadow-sm hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300 flex flex-col justify-between min-h-[360px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Financial Ingress</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500">Gross revenue performance compared dynamically over time metrics.</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-lg">
              <TrendingUp className="h-3.5 w-3.5" /> Live Vector Tracking
            </div>
          </div>
          
         
          <div className="flex-1 w-full flex items-end justify-between gap-2 pt-8 h-48 px-2">
            {[40, 55, 45, 60, 75, 65, 90, 80, 95, 85, 110, 130].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar">
                <div className="w-full relative rounded-t-lg bg-gradient-to-t from-indigo-500/20 to-indigo-500 group-hover/bar:to-violet-500 transition-all duration-300" style={{ height: `${height}px` }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap shadow">
                    ${height}k
                  </div>
                </div>
                <span className="text-[10px] text-gray-400 font-medium uppercase font-mono">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        
        <div className="rounded-2xl border border-indigo-100 dark:border-indigo-950/60 bg-gradient-to-b from-indigo-50/40 to-white/90 dark:from-indigo-950/20 dark:to-gray-900/70 backdrop-blur-md p-6 shadow-sm flex flex-col justify-between min-h-[360px]">
          <div className="space-y-4">
            <div className="h-10 w-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/20">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">System Controls</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                Quickly access configuration layers, manage systemic data variables, or adjust platform wide notification settings.
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-6">
            <Link 
              href="/users"
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-indigo-500/30 dark:hover:border-indigo-400/30 transition-all cursor-pointer group"
            >
              <span>User Directories</span>
              <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
            </Link>
            <Link 
              href="/settings"
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-indigo-500/30 dark:hover:border-indigo-400/30 transition-all cursor-pointer group"
            >
              <span>Global Configurations</span>
              <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
