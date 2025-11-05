"use client";
import { useState } from "react";

import { BookOpen, Users, Home, Search, User } from "lucide-react";
import Link from "next/link";

import Profile from "@/components/Profile";
import { SessionProvider } from "next-auth/react";

const Sidebar = ({ children }) => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, path: "/dashboard" },
    { id: "search", label: "Search", icon: Search, path: "/search" },
    { id: "groups", label: "Groups", icon: Users, path: "/groups" },
    { id: "profile", label: "Profile", icon: User, path: "/profile" },
  ];

  return (
    <div className="flex h-full bg-gray-100">
      {/* Sidebar */}
      <aside
        className="w-96 flex flex-col"
        style={{ backgroundColor: "#0C2B4E" }}
      >
        {/* Logo/Brand */}
        <div className="p-6 border-b" style={{ borderColor: "#1A3D64" }}>
          <div className="flex items-center gap-2 text-white">
            <BookOpen size={32} />
            <div>
              <h1 className="text-xl font-bold">StudyHub</h1>
              <p className="text-xs opacity-75">Learn Together</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <Link href={"/"} key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:cursor-pointer ${
                      isActive
                        ? "text-white font-medium"
                        : "text-gray-300 hover:text-white"
                    }`}
                    style={{
                      backgroundColor: isActive ? "#1A3D64" : "transparent",
                    }}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                </Link>
              );
            })}
          </ul>
        </nav>

        {/* User Info at Bottom */}
        <div className="p-4 border-t" style={{ borderColor: "#1A3D64" }}>
          <div className="flex items-center gap-3 text-white">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#1D546C" }}
            >
              <User size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs opacity-75">Student</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <SessionProvider>
        <main
          className="flex-1 overflow-auto"
          style={{ backgroundColor: "#F4F4F4" }}
        >
          <div className="w-screen h-full bg-white">
            {/* {activeTab === "dashboard" && <DashboardContent />}
          {activeTab === "search" && <SearchContent />}
          {activeTab === "groups" && <GroupsContent />} */}
            {activeTab === "profile" && <Profile />}
          </div>
        </main>
      </SessionProvider>
    </div>
  );
};

export default Sidebar;
