import { useState } from "react";
import LoginTab from "../../components/user/LoginTab";
import RegisterTab from "../../components/user/RegisterTab";

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6">
        {/* Logo */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-blue-600">ExploreEaseIndia</h1>
          <p className="text-gray-500 italic">
            Discover India's Beauty with Ease
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setActiveTab("login")}
            className={`px-4 py-2 rounded-l-lg font-medium ${
              activeTab === "login"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`px-4 py-2 rounded-r-lg font-medium ${
              activeTab === "register"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Register
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "login" ? <LoginTab /> : <RegisterTab />}

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-500">
          ExploreEaseIndia © 2025 - Your Gateway to Incredible India
        </p>
      </div>
    </div>
  );
}
