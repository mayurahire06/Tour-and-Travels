import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    try {
      const response = await axios.post("http://localhost:9090/api/admin/login", {
        email,
        password,
      });
      if (response.data && response.data.status === "success") {
        // Backend returns status/message only; set a session flag for route guard
        localStorage.setItem("adminToken", "admin-session");
        navigate("/admin/dashboard", { replace: true });
      } else {
        setErrorMessage(response.data?.message || "Invalid email or password.");
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || err.response?.data || "Login failed"
      );
    }
  };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   try {
//     const response = await fetch("http://localhost:8080/api/admin/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(form),
//     });

//     const data = await response.json();

//     if (response.ok) {
//       // Save token in localStorage
//       localStorage.setItem("adminToken", data.token);
//       // Navigate to dashboard
//       navigate("/admin/dashboard");
//     } else {
//       setError(data.error || "Login failed");
//     }
//   } catch (err) {
//     setError("Network error");
//   }
// };


  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('/api/placeholder/1200/800')" }}>
      <div className="bg-white/90 p-8 rounded-xl shadow-xl w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-6">
          <svg className="mx-auto w-40 h-24" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M75,80 L40,30 L60,55 L90,15 L120,55 L140,30 L160,80 Z" fill="#4CAF50" />
            <circle cx="140" cy="25" r="15" fill="#FFC107" />
            <text x="170" y="45" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#2E3B4E">Explore</text>
            <text x="170" y="70" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#2E3B4E">Ease</text>
            <text x="240" y="70" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#FF5722">India</text>
            <path d="M170,75 L330,75" stroke="#2E3B4E" strokeWidth="2" />
          </svg>
        </div>

        {/* Title */}
        <h3 className="text-2xl text-center text-blue-700 font-semibold mb-6">Admin Portal</h3>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-gray-700 mb-1">Email</label>
            <input
              type="text"
              id="email"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded shadow-md transition-transform duration-200 transform hover:-translate-y-1"
            >
              <i className="fas fa-sign-in-alt mr-2"></i> Login
            </button>
          </div>

          <div className="text-center text-sm text-blue-500 hover:underline">
            <a href="#">Forgot password?</a>
          </div>
        </form>

        {/* Error message */}
        {errorMessage && (
          <div className="bg-red-100 text-red-800 px-4 py-2 rounded mt-4 flex items-center space-x-2">
            <i className="fas fa-exclamation-circle"></i>
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="border-t mt-6 pt-4 text-center text-sm text-gray-500">
          <p>ExploreEaseIndia Admin Portal © 2025</p>
          <p>For assistance, contact IT support</p>
        </div>
      </div>
    </div>
  );
}
