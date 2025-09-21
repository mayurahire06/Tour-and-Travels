import React, { useState } from "react";
import { FaCommentDots } from "react-icons/fa";
import axios from "axios";

//make en entity having id, userId, feedCat, feedComment, createdAt

export default function Feedback() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    console.log("Submitting feedback:", data);

    try {
      const response = await axios.post(
        "http://localhost:9090/api/users/feedback",
        data
      );
      console.log("Feedback submitted:", response.data);
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }

    form.reset();
    handleClose();
  };

  return (
    <>
      {/* Feedback Icon */}
      <div
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center cursor-pointer w-20 h-20 z-[1000] hover:bg-blue-800"
        onClick={handleOpen}
      >
        <FaCommentDots className="text-4xl" />
      </div>

      {/* Feedback Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-[1100]">
          <div className="bg-white rounded-lg w-full max-w-md mx-4">
            {/* Header */}
            <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-2 rounded-t-lg">
              <h5 className="text-lg font-semibold">Feedback Form</h5>
              <button
                className="text-white text-2xl font-bold"
                onClick={handleClose}
              >
                &times;
              </button>
            </div>

            {/* Form */}
            <form id="feedbackForm" onSubmit={handleSubmit} className="px-4 py-4">
              <div className="mb-4">
                <label
                  htmlFor="feedCat"
                  className="block text-sm font-medium mb-1"
                >
                  Category
                </label>
                <select
                  id="feedCat"
                  name="feedCat"
                  required
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  <option value="Suggestion">Suggestion</option>
                  <option value="Compliment">Compliment</option>
                </select>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="feedComment"
                  className="block text-sm font-medium mb-1"
                >
                  Your comments
                </label>
                <textarea
                  id="feedComment"
                  name="feedComment"
                  rows="4"
                  required
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
