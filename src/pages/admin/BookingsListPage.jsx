import React, { useEffect, useState } from "react";
import axios from "axios";

const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get("http://localhost:9090/api/bookings"); // API endpoint
      setBookings(response.data);
      setBookingCount(response.data.length);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePrint = () => {
    const printDateElement = document.getElementById("printDate");
    const now = new Date();
    if (printDateElement) printDateElement.textContent = now.toLocaleString();
    window.print();
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString();
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {/* Page Header */}
      <div className="bg-white shadow-md py-6 mb-8">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold relative inline-block">
            Booking Records
            <span className="absolute bottom-0 left-0 w-12 h-1 bg-gray-900"></span>
          </h2>
        </div>
      </div>

      {/* Booking Card */}
      <div className="container mx-auto mb-10">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-lg font-semibold">
              All Bookings{" "}
              <span className="inline-block bg-gray-900 text-white px-3 py-1 rounded-full text-sm ml-2">
                {bookingCount}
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
              <h3 className="text-xl font-bold">Booking Records Report</h3>
              <p>
                Generated on <span id="printDate"></span>
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold">User ID</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Tour ID</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Members</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Booking Date</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Total Price</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Transportation</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Travelers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {bookings.length > 0 ? (
                    bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">{booking.userId}</td>
                        <td className="px-4 py-2">{booking.tourId}</td>
                        <td className="px-4 py-2">{booking.members}</td>
                        <td className="px-4 py-2">{formatDate(booking.bookingDate)}</td>
                        <td className="px-4 py-2">{booking.totalPrice.toFixed(2)}</td>
                        <td className="px-4 py-2">{booking.transportation || "N/A"}</td>
                        <td className="px-4 py-2">
                          {booking.travelers && booking.travelers.length > 0
                            ? booking.travelers.map((t) => t.name).join(", ")
                            : "No travelers"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-4 py-10 text-center text-gray-400">
                        <i className="fas fa-calendar-times text-3xl mb-3"></i>
                        <p>No bookings found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="text-right mt-4 print:hidden">
              <p>Total Records: {bookingCount}</p>
            </div>
          </div>

          {bookings.length > 0 && (
            <div className="flex justify-between items-center mt-4 print:hidden">
              <small className="text-gray-500">
                Showing {bookingCount} booking records
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingList;
