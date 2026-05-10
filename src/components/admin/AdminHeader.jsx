import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear admin session data
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    // Navigate to admin login
    navigate('/admin/login', { replace: true });
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-gray-800 text-white shadow">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Brand */}
        <Link to="/admin/dashboard" className="text-xl font-bold flex items-center gap-2">
          ✈️ <span className="hidden sm:inline">Tours Admin</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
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

        {/* Desktop Profile Dropdown */}
        <div className="hidden md:block relative">
          <button 
            onClick={toggleDropdown}
            className="flex items-center gap-2 hover:text-blue-400 transition"
          >
            <span>Admin</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5.25 7L10 11.75 14.75 7z" />
            </svg>
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg z-10">
              <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
              <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Settings</Link>
              <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Change Password</Link>
              <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Notifications</Link>
              <hr className="my-1" />
              <button 
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={toggleMobileMenu}
            className="text-white hover:text-blue-400 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-700 border-t border-gray-600">
          <nav className="flex flex-col py-4">
            <Link 
              to="/admin/dashboard" 
              className="block px-4 py-2 hover:bg-gray-600 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link 
              to="/admin/finance" 
              className="block px-4 py-2 hover:bg-gray-600 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Finance
            </Link>
            <Link 
              to="/admin/tours" 
              className="block px-4 py-2 hover:bg-gray-600 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Tours
            </Link>
            <Link 
              to="/admin/bookings" 
              className="block px-4 py-2 hover:bg-gray-600 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Bookings
            </Link>
            <Link 
              to="/admin/users" 
              className="block px-4 py-2 hover:bg-gray-600 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Users
            </Link>
            <Link 
              to="/admin/feedback" 
              className="block px-4 py-2 hover:bg-gray-600 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Feedback
            </Link>
            <hr className="my-2 border-gray-600" />
            <button 
              onClick={handleLogout}
              className="block w-full text-left px-4 py-2 hover:bg-gray-600 transition text-red-400"
            >
              Logout
            </button>
          </nav>
        </div>
      )}

      {/* Click outside to close dropdown */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </header>
  );
}
