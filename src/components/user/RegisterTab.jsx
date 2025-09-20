import React, { useState } from 'react';
import axios from "axios";
import { FaUserPlus, FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";

const RegisterTab = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: ""
  });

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
      const response = await axios.post("http://localhost:9090/api/users/register", form);
      setMessage({ type: "success", text: response.data });
      
      navigate("/api/users/login");
    } catch (error) {
      setMessage({ type: "error", text: "Registration failed!" });
      console.error(error);
    }
  };

  return (
    <>
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* First Name */}
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        {/* Last Name */}
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
      </div>

      {/* Phone */}
      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded"
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded"
      />

      {/* Password */}
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded"
      />

      {/* Messages */}
      {message && (
        <p className={message.type === "success" ? "text-green-500" : "text-red-500"}>
          {message.text}
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-center gap-2 pt-4">
        <button type="reset" className="border border-blue-700 px-6 py-2 rounded text-blue-700">
          Reset
        </button>
        <button type="submit" className="bg-blue-800 px-6 py-2 rounded text-white">
          <FaUserPlus className="inline-block mr-2" />
          Create Account
        </button>
      </div>
    </form>
    </>
  );
};

export default RegisterTab;
