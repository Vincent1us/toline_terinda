"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AdminSidebarProps {
  children: React.ReactNode;
}  

export default function AdminSidebar({ children }: AdminSidebarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/services", label: "Services" },
    { href: "/admin/customer", label: "Customer" },
    { href: "/admin/settings", label: "Settings" },
  ];

  return (
    <div className="md:flex block min-h-screen bg-gradient-to-br from-blue-100 via-sky-100 to-cyan-100">
      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between bg-gradient-to-r from-blue-600 to-sky-600 text-white p-4 shadow-lg">
        <span className="font-bold text-lg tracking-wide">Admin Panel</span>
        <button 
          onClick={() => setOpen(!open)}
          className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Overlay Mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-blue-900/30 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed z-50 top-0 left-0 h-full w-64
          bg-gradient-to-b from-white to-blue-50
          text-gray-800 shadow-xl
          transform transition-all duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Sidebar Header with subtle pattern */}
        <div className="relative p-6 border-b border-blue-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-sky-500/5"></div>
          <div className="relative">
            <h1 className="text-2xl font-bold text-blue-800 tracking-tight">Admin Panel</h1>
            <p className="text-sm font-medium text-blue-600 mt-1 tracking-wide">PDAM</p>
          </div>
        </div>

        {/* Navigation with better contrast */}
        <nav className="p-4 mt-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`
                  block py-3 px-4 mb-2 rounded-xl
                  transition-all duration-200 font-medium
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white shadow-md shadow-blue-500/30 border-l-4 border-white' 
                    : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700 hover:shadow-sm hover:translate-x-1'
                  }
                `}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer with better visibility */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-blue-100 bg-gradient-to-t from-blue-50/50 to-transparent">
          <div className="mb-3 px-2">
            <p className="text-sm font-semibold text-gray-800">Admin User</p>
            <p className="text-xs text-blue-600 font-medium">admin@pdam.com</p>
          </div>
          <button className="w-full py-2.5 px-4 text-left text-sm font-medium text-blue-700 hover:text-white bg-blue-50 hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-600 rounded-xl transition-all duration-200 hover:shadow-md group">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content with better contrast */}
      <main className="flex-1 md:ml-64 p-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 min-h-[calc(100vh-3rem)] border border-white/50">
          {children}
        </div>
      </main>
    </div>
  );
}