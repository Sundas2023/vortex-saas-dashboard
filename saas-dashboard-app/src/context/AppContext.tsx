"use client";

import { createContext, useContext, useState, useEffect } from "react";

type AppContextType = {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  emailAlerts: boolean;
  setEmailAlerts: (val: boolean) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Default status logged in rakhte hain
  const [emailAlerts, setEmailAlerts] = useState<boolean>(true);

  // Sync with local storage safely
  useEffect(() => {
    const savedAuth = localStorage.getItem("isLoggedIn");
    if (savedAuth === "false") setIsLoggedIn(false);
    
    const savedAlerts = localStorage.getItem("emailAlerts");
    if (savedAlerts === "false") setEmailAlerts(false);
  }, []);

  const login = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.setItem("isLoggedIn", "false");
  };

  const updateEmailAlerts = (val: boolean) => {
    setEmailAlerts(val);
    localStorage.setItem("emailAlerts", val ? "true" : "false");
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, login, logout, emailAlerts, setEmailAlerts: updateEmailAlerts }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
}