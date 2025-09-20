import React, { useState } from "react";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginTab = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:9090/api/users/login",
        form
      );

      setMessage({ type: "success", text: response.data });

      // ✅ redirect to home after login
      navigate("/");
    } catch (error) {
      setMessage({ type: "error", text: "Login failed!" });
      console.error(error);
    }
  };

  return (
    <>
      <br />
      <br />
      <br />
      <form onSubmit={handleSubmit} method="post" className="space-y-4">
        {/* Email input */}
        <div>
          <div className="relative">
            <input
              type="email"
              id="loginEmail"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="peer block w-full rounded-md border border-gray-300 bg-gray-50 py-3 px-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <label
              htmlFor="loginEmail"
              className="absolute top-1/2 left-4 -translate-y-1/2 cursor-text bg-gray-50 px-1 text-gray-500 transition-all peer-focus:-top-2 peer-focus:left-3 peer-focus:-translate-y-full peer-focus:scale-75 peer-focus:text-blue-600"
            >
              <FaEnvelope className="inline-block mr-2" />
              Email address
            </label>
          </div>
        </div>

        {/* Password input */}
        <div>
          <div className="relative">
            <input
              type="password"
              id="password1"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="peer block w-full rounded-md border border-gray-300 bg-gray-50 py-3 px-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <label
              htmlFor="password1"
              className="absolute top-1/2 left-4 -translate-y-1/2 cursor-text bg-gray-50 px-1 text-gray-500 transition-all peer-focus:-top-2 peer-focus:left-3 peer-focus:-translate-y-full peer-focus:scale-75 peer-focus:text-blue-600"
            >
              <FaLock className="inline-block mr-2" />
              Password
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-blue-700 py-3 px-4 font-semibold text-white transition hover:bg-blue-800"
        >
          Sign in <FaArrowRight className="inline-block ml-2" />
        </button>

        <div className="text-center">
          <a
            href="/user/resetPassword.jsp"
            className="text-blue-700 hover:underline"
          >
            Forgot password?
          </a>
        </div>
      </form>

      {/* ✅ show message */}
      {message && (
        <p
          className={`mt-4 text-center ${
            message.type === "success" ? "text-green-600" : "text-red-600"
          }`}
        >
          {message.text}
        </p>
      )}
    </>
  );
};

export default LoginTab;
