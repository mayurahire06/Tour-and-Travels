import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useCategories } from "@/context/CategoriesContext";
import { useTours } from "@/context/ToursContext";
import axios from "axios";

export default function ToursPage() {
  const [msg, setMsg] = useState("");
  const { catId } = useParams();
  const navigate = useNavigate();

  // Modal state
  const [editTour, setEditTour] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    price: "",
    startDate: "",
    endDate: "",
    duration: "",
    capacity: "",
    source: "",
    destination: "",
    transportation: "",
    tdPrice: "",
    itinerary: "",
    categoryId: "",
  });

  const { categories, catLoading } = useCategories();
  const { tours, fetchTours, loading } = useTours();

  useEffect(() => {
    fetchTours(catId);
  }, [catId]);

  // Edit tour handler
  const handleEdit = (tour) => {
    setEditTour(tour);
    setEditForm({
      title: tour.title || "",
      description: tour.description || "",
      price: tour.price || "",
      startDate: tour.startDate ? tour.startDate.substring(0, 10) : "",
      endDate: tour.endDate ? tour.endDate.substring(0, 10) : "",
      duration: tour.duration || "",
      capacity: tour.capacity || "",
      source: tour.source || "",
      destination: tour.destination || "",
      transportation: tour.transportation || "",
      tdPrice: tour.tdPrice || "",
      itinerary: tour.itinerary || "",
      categoryId: tour.categoryId || "",
    });
  };

  // Handle edit form change
  const handleEditFormChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Submit edit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...editForm,
        price: parseFloat(editForm.price),
        duration: parseInt(editForm.duration),
        capacity: parseInt(editForm.capacity),
        tdPrice: parseFloat(editForm.tdPrice),
        categoryId: editForm.categoryId ? Number(editForm.categoryId) : null,
        startDate: editForm.startDate,
        endDate: editForm.endDate,
      };
      await axios.put(
        `http://localhost:9090/api/tours/${editTour.id}`,
        payload
      );
      setMsg("Tour updated successfully!");
      setEditTour(null);
      fetchTours(catId);
    } catch (error) {
      setMsg("Error updating tour. " + error.message);
    }
  };

  // Delete tour handler
  const handleDelete = async (tourId) => {
    if (!window.confirm("Are you sure you want to delete this tour?")) return;
    try {
      //there is no reponse coming from backend after delete because that returning void
      await axios.delete(
        `http://localhost:9090/api/tours/${tourId}`
      );

      // console.log("Delete response: ", response.data);
      // if (response.status === 200) {
        setMsg("Tour deleted successfully!");
        fetchTours(catId);
      // } else {
      //   setMsg("Failed to delete tour.");
      // }
    } catch (error) {
      setMsg("Error deleting tour. ", error.message);
    }
  };

  if (catLoading || loading) return <p>Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* ✅ status message */}
      {msg && (
        <div
          className={`relative mb-4 p-4 rounded ${
            msg.includes("success")
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          <button
            className="absolute top-2 right-2 text-xl text-gray-500 hover:text-gray-800"
            onClick={() => setMsg("")}
            aria-label="Close"
          >
            &times;
          </button>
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
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      onClick={() => handleEdit(tour)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDelete(tour.id)}
                    >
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

      {/* Edit Modal */}
      {editTour && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4 text-center">
              Edit Tour #{editTour.id}
            </h3>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  value={editForm.title}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input
                  type="number"
                  name="price"
                  value={editForm.price}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Destination
                </label>
                <input
                  type="text"
                  name="destination"
                  value={editForm.destination}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Duration (days)
                </label>
                <input
                  type="number"
                  name="duration"
                  value={editForm.duration}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Capacity</label>
                <input
                  type="number"
                  name="capacity"
                  value={editForm.capacity}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={editForm.endDate}
                  onChange={handleEditFormChange}
                  required
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setEditTour(null)}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
