import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginTab() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Call your backend login API
      const response = await axios.post("http://localhost:9090/api/users/login", form);

      if (response.data && response.data.user) {
        // Save token/user data in localStorage
        localStorage.setItem("token", response.data.status);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("userId", response.data.user.id);

        // Dispatch a custom event to notify of localStorage change
        window.dispatchEvent(new Event("localStorageUserChanged")); 

        navigate("/", { replace: true }); 
      }
    } catch (err) {
      setError("Invalid email or password", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Forgot Password Link */}
      <div className="text-right">
        <a 
          href="/forgot-password" 
          className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
        >
          Forgot Password?
        </a>
      </div>

      {/* Error Message */}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700"
      >
        Sign In
      </button>
    </form>
  );
}