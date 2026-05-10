import { useState } from "react";
import axios from "axios";

export default function RegisterTab() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:9090/api/users/register",
        form,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      // setMessage("✅ User registered successfully!");
      setMessage(response.data.message);
      // console.log("Registered user:", response.data);

      // Reset form
      setForm({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.error("Registration failed:", error);
      setMessage("❌ Registration failed. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            First Name
          </label>
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Last Name
          </label>
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Phone</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          pattern="^\d{10}$"
          className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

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

      {/* Buttons */}
      <div className="flex justify-center gap-4">
        <input
          type="reset"
          value="Reset"
          className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50"
        />
        <button
          type="submit"
          className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          Create Account
        </button>
      </div>

      {/* Message */}
      {message && (
        <p className="text-center mt-4 text-sm font-medium text-red-500">
          {message}
        </p>
      )}
    </form>
  );
}
