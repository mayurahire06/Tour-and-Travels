import { useState } from "react";

export default function RegisterTab() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    password: "",
    question: "",
    ans: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register data:", form);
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
            name="firstname"
            value={form.firstname}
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
            name="lastname"
            value={form.lastname}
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

      {/* Security Question */}
      {/* <div>
        <label className="block text-sm font-medium text-gray-700">
          Security Question
        </label>
        <select
          name="question"
          value={form.question}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="" disabled>
            Select your security question
          </option>
          <option>What city were you born in?</option>
          <option>What's your favorite book?</option>
          <option>What was your first pet's name?</option>
          <option>What's your favorite travel destination in India?</option>
          <option>What was your first travel experience?</option>
        </select>
      </div> */}

      {/* Answer */}
      {/* <div>
        <label className="block text-sm font-medium text-gray-700">Answer</label>
        <input
          type="text"
          name="ans"
          value={form.ans}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div> */}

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
    </form>
  );
}
