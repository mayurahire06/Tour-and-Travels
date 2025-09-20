import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useCategories } from "@/context/CategoriesContext";
import { useTours } from "@/context/ToursContext";

export default function ToursPage() {
  const [msg, setMsg] = useState("");
  const { catId } = useParams();
  const navigate = useNavigate();

  // ✅ context hooks
  const { categories, catLoading } = useCategories();
  const { tours, fetchTours, loading } = useTours();

  // Fetch tours whenever category changes
  useEffect(() => {
    fetchTours(catId);
  }, [catId]);

  if (catLoading || loading) return <p>Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* ✅ status message */}
      {msg && (
        <div
          className={`mb-4 p-4 rounded ${
            msg.includes("success")
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {msg}
        </div>
      )}

      {/* Header + Add Tour */}
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-xl font-semibold">Manage Tours</h4>
        <Link
          to="add-tour"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add New Tour
        </Link>
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <select
          value={catId || ""} // ✅ keep the selected value persistent
          onChange={(e) => {
            const catId = e.target.value;
            if (catId) {
              navigate(`/admin/tours/category/${catId}`);
            } else {
              navigate("/admin/tours");
            }
          }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tours Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-2 border">Tour Id</th>
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Destination</th>
              <th className="p-2 border">Duration</th>
              <th className="p-2 border">Capacity</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tours.length ? (
              tours.map((tour) => (
                <tr key={tour.id} className="border">
                  <td className="p-2 border">{tour.id}</td>
                  <td className="p-2 border">{tour.title}</td>
                  <td className="p-2 border truncate max-w-xs">
                    {tour.description}
                  </td>
                  <td className="p-2 border">₹{tour.price}</td>
                  <td className="p-2 border">{tour.destination}</td>
                  <td className="p-2 border">{tour.duration} days</td>
                  <td className="p-2 border">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        tour.capacity > 10 ? "bg-green-600" : "bg-yellow-500"
                      }`}
                    >
                      {tour.capacity}
                    </span>
                  </td>
                  <td className="p-2 border space-x-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                      Edit
                    </button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center p-4">
                  No tours found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
