import React, { useEffect, useState } from "react";
import axios from "axios";

const MyTours = () => {
  const [myTours, setMyTours] = useState([]);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      const userId = localStorage.getItem("userId"); // Ensure userId is stored
      const response = await axios.get(
        `http://localhost:9090/api/bookings/user/${userId}`
      );
      // console.log(response.data);
      setMyTours(response.data);
    } catch (error) {
      console.error("Error fetching tours:", error);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans p-4">
      <h1 className="text-2xl font-bold mb-6 relative inline-block">
        My Tours
        <span className="absolute bottom-0 left-0 w-12 h-1 bg-gray-900"></span>
      </h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold">
                Booking ID
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold">
                Members
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold">
                Booking Date
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold">
                Transport
              </th>
              {/* <th className="px-4 py-2 text-left text-sm font-semibold">
                Route
              </th> */}
              <th className="px-4 py-2 text-left text-sm font-semibold">
                Price
              </th>
              {/* <th className="px-4 py-2 text-left text-sm font-semibold">
                Tour Dates
              </th> */}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {myTours.length > 0 ? (
              myTours.map((booking) => {
                const tour = booking.tour || {}; // assuming tour details exist
                // {console.log("Tour details from my tours:", tour);}
                return (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2">{booking.id}</td>
                    <td className="px-4 py-2">{booking.members}</td>
                    <td className="px-4 py-2">{formatDate(booking.bookingDate)}</td>
                    <td className="px-4 py-2">{booking.transportation || "N/A"}</td>
                    {/* <td className="px-4 py-2">
                      {tour.source || "N/A"} → {tour.destination || "N/A"}
                      
                    </td> */}
                    <td className="px-4 py-2">
                      {booking.totalPrice ? `$${booking.totalPrice}` : "N/A"}
                    </td>
                    {/* <td className="px-4 py-2">
                      {tour.startDate || "N/A"} to {tour.endDate || "N/A"}
                    </td> */}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="px-4 py-10 text-center text-gray-400">
                  <i className="fas fa-plane-departure text-3xl mb-3"></i>
                  <p>No tours booked yet. Ready to explore?</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTours;
