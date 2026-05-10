import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const response = await axios.post("http://localhost:9090/api/admin/login", {
        email,
        password,
      });
      console.log('response data ', response.data);
      if (response.data && response.data.status === 'success') {
        // Backend does not return a JWT; persist a session flag for route guard
        localStorage.setItem("adminToken", "admin-session");
        setMessage("Login successful!");
        navigate("/admin/dashboard");
      } else {
        setMessage(response.data?.message || "Invalid credentials.");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.response?.data ||
        "Login failed"
      );
    }
  };

  return (
    <div className="flex justify-center items-center">
      <form onSubmit={handleLogin} className="bg-gray-100 p-6 rounded shadow-md w-80">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
          Login
        </button>
        {message && <p className="mt-3 text-red-500">{message}</p>}
      </form>
    </div>
  );
}