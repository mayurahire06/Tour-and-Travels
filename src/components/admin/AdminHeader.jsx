import React from "react";
import { Link } from "react-router-dom";

export default function AdminHeader() {
  return (
    <header className="bg-gray-800 text-white shadow">
  
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Brand */}
        <Link to="/admin/dashboard" className="text-xl font-bold flex items-center gap-2">
          ✈️ <span>Tours Admin</span>
        </Link>

        {/* Navigation */}
        <nav className="flex gap-6 text-sm font-medium">
          <Link to="/admin/dashboard" className="hover:text-blue-400 transition">
            Dashboard
          </Link>
          <Link to="/admin/finance" className="hover:text-blue-400 transition">
            Finance
          </Link>
          <Link to="/admin/tours" className="hover:text-blue-400 transition">
            Tours
          </Link>
          <Link to="/admin/bookings" className="hover:text-blue-400 transition">
            Bookings
          </Link>
          <Link to="/admin/users" className="hover:text-blue-400 transition">
            Users
          </Link>
          <Link to="/admin/feedback" className="hover:text-blue-400 transition">
            Feedback
          </Link>
        </nav>

        {/* Profile Dropdown (static for now) */}
        <div className="relative group">
          <button className="flex items-center gap-2 hover:text-blue-400 transition">
            <span>Admin</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5.25 7L10 11.75 14.75 7z" />
            </svg>
          </button>
          <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg hidden group-hover:block z-10">
            <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
            <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Settings</Link>
            <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Change Password</Link>
            <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Notifications</Link>
            <hr className="my-1" />
            <Link to="/admin/logout" className="block px-4 py-2 hover:bg-gray-100 text-red-500">Logout</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
