import React, { useEffect, useState } from "react";
import axios from "axios";

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [expandedIds, setExpandedIds] = useState([]);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const response = await axios.get("http://localhost:9090/api/feedbacks"); // fetch from your controller
      setFeedbacks(response.data);
      setFeedbackCount(response.data.length);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    }
  };

  const handlePrint = () => {
    const printDateElement = document.getElementById("printDate");
    if (printDateElement) printDateElement.textContent = new Date().toLocaleString();
    window.print();
  };

  const getCategoryClass = (category) => {
    if (!category) return "bg-blue-500";
    switch (category.toLowerCase()) {
      case "complaint":
        return "bg-red-500";
      case "suggestion":
        return "bg-yellow-400";
      case "appreciation":
        return "bg-green-500";
      default:
        return "bg-blue-500";
    }
  };

  const toggleFeedback = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {/* Page Header */}
      <div className="bg-white shadow-md py-6 mb-8">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold relative inline-block">
            Customer Feedback
            <span className="absolute bottom-0 left-0 w-12 h-1 bg-gray-900"></span>
          </h2>
        </div>
      </div>

      {/* Feedback Card */}
      <div className="container mx-auto mb-10">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-lg font-semibold">
              All Feedback{" "}
              <span className="inline-block bg-gray-900 text-white px-3 py-1 rounded-full text-sm ml-2">
                {feedbackCount}
              </span>
            </h5>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 border border-gray-800 text-gray-800 text-sm px-3 py-1 rounded hover:bg-gray-800 hover:text-white transition"
            >
              <i className="fas fa-print"></i> Print Records
            </button>
          </div>

          <div id="printSection" className="print-section">
            <div className="text-center mb-4 print:hidden">
              <h3 className="text-xl font-bold">Customer Feedback Report</h3>
              <p>
                Generated on <span id="printDate"></span>
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold">ID</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Customer Name</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Category</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Feedback</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {feedbacks.length > 0 ? (
                    feedbacks.map((f) => (
                      <tr key={f.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">{f.id}</td>
                        <td className="px-4 py-2">{f.firstName} {f.lastName}</td>
                        <td className="px-4 py-2">
                          <span
                            className={`text-white px-2 py-1 rounded text-xs font-semibold ${getCategoryClass(f.feedCat)}`}
                          >
                            {f.feedCat || "N/A"}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          <div
                            className={`truncate max-w-xs cursor-pointer ${
                              expandedIds.includes(f.id) ? "whitespace-normal" : "truncate"
                            }`}
                            onClick={() => toggleFeedback(f.id)}
                          >
                            {f.feedComment}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-10 text-center text-gray-400">
                        <i className="fas fa-comments text-3xl mb-3"></i>
                        <p>No feedback records found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="text-right mt-4 print:hidden">
              <p>Total Records: {feedbackCount}</p>
            </div>
          </div>

          {feedbacks.length > 0 && (
            <div className="flex justify-between items-center mt-4 print:hidden">
              <small className="text-gray-500">
                Showing {feedbackCount} feedback records
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackList;
