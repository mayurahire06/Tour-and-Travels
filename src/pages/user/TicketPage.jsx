import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendarAlt, FaBus, FaUsers } from "react-icons/fa";

export default function TicketPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
//   const [travelerDetails, setTravelerDetails] = useState([]);
  const [itineraryContent, setItineraryContent] = useState("");
//   const [source, setSource] = useState("");
//   const [destination, setDestination] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [transportType, setTransportType] = useState("");
//   const [members, setMembers] = useState(0);
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [title, setTitle] = useState("");
  const [lastname, setLastname] = useState("");
//   const [departureTime, setDepartureTime] = useState("");
//   const [arrivalTime, setArrivalTime] = useState("");

  const location = useLocation();
  const booking = location.state?.booking;
  const tour = location.state?.tour;

    // console.log("Tour data in TicketPage:", tour); // Debugging line
    // console.log("Booking data in TicketPage:", booking); // Debugging line

  // Format current date as "DD MMM YYYY"
  const currentDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Fetch data from location.state and authenticate user
  useEffect(() => {
    // Check for user authentication
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/auth");
      return;
    }
    const userData = JSON.parse(storedUser);
    setUser(userData);
    setLastname(userData.lastname || ""); // Assuming user object has lastname

    // Use data from location.state (passed from ReviewPackagePage)
    const state = location.state || {};
    setItineraryContent(state.itineraryContent || "");
    try {
    //   setTravelerDetails(JSON.parse(state.travelerDetails || "[]"));
    } catch (e) {
      console.error("Error parsing traveler details:", e);
    //   setTravelerDetails([]);
    }
    // setSource(state.source || "");
    // setDestination(state.destination || "");
    // setStartDate(state.startDate || "");
    // setEndDate(state.endDate || "");
    // setTransportType(state.transportType || "");
    // setMembers(parseInt(state.members) || 0);
    // setTotalPrice(state.formattedTotalPrice || 0);
    // setTitle(state.title || "Amazing Tour Package");
    // setDepartureTime(state.departureTime || ""); // Mock if not passed
    // setArrivalTime(state.arrivalTime || ""); // Mock if not passed
  }, [navigate, location.state]);

  // Render itinerary content
  const renderItinerary = () => {
    if (!itineraryContent) {
      return (
        <p className="text-gray-500">
          No itinerary information available for this tour.
        </p>
      );
    }

    const days = itineraryContent
      .split("\n\n")
      .filter((day) => day.trim() !== "");
    return days.map((day, index) => {
      const lines = day.split("\n").filter((line) => line.trim() !== "");
      const dayTitle = lines[0];
      return (
        <div key={index} className="mb-10">
          <h3 className="text-xl font-bold text-blue-600 mb-3 border-b border-blue-100 pb-2">
            {dayTitle}
          </h3>
          <div className="space-y-3 pl-4">
            {lines.slice(1).map((activity, idx) => {
              const isHighlight = activity.startsWith("**");
              const cleanActivity = isHighlight
                ? activity.substring(2).trim()
                : activity;
              return (
                <div
                  key={idx}
                  className={`activity-item ${
                    isHighlight
                      ? "font-semibold text-gray-800"
                      : "text-gray-600"
                  }`}
                >
                  {isHighlight ? (
                    <span className="bg-yellow-100 px-2 py-1 rounded">
                      {cleanActivity}
                    </span>
                  ) : (
                    cleanActivity
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    });
  };

  // Handle print/download ticket
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <br />
      <br />

      <div className="container mx-auto px-4 py-8">
        {/* Button Container */}
        <div className="flex justify-center space-x-4 mb-6 print:hidden">
          <button
            onClick={handlePrint}
            className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Ticket
          </button>
        </div>

        {/* Ticket Card */}
        <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
          {/* Ticket Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m21 12-6-6-6 6 6 6 6-6Z"></path>
                <path d="M3 12h.01"></path>
                <path d="M12 3v.01"></path>
                <path d="M12 21v.01"></path>
                <path d="M21 12h.01"></path>
              </svg>
              <div>
                <h1 className="text-2xl font-bold">ExploreEase</h1>
                <p className="text-sm text-gray-600">India Edition</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Booking ID</p>
              <p className="font-bold">EE-IND-2024-7845</p>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{tour.title}</h2>

              {/* Destination/Route */}
              <div className="flex items-start mb-4">
                <FaMapMarkerAlt className="text-gray-600 mr-2 mt-1" />
                <div>
                  {tour.source ? (
                    <>
                      <p className="text-sm text-gray-600">Route</p>
                      <p className="font-medium">
                        {tour.source} <strong>to</strong> {tour.destination}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600">Destination</p>
                      <p className="font-medium">Lets meet at: {tour.destination}</p>
                    </>
                  )}
                </div>
              </div>

              {/* Travel Period */}
              <div className="flex items-start mb-4">
                <FaCalendarAlt className="text-gray-600 mr-2 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Travel Period</p>
                  <p className="font-medium">
                    {tour.startDate} - {tour.endDate}
                  </p>
                </div>
              </div>

              {/* Transport */}
              <div className="flex items-start mb-4">
                <FaBus className="text-gray-600 mr-2 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Transport</p>
                  <p className="font-medium">{booking.transportation || "None"}</p>
                  <div className="text-sm text-gray-500 mt-1">
                    {tour.source ? (
                      <>
                        <div className="flex items-center gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                          </svg>
                          <span>Departure Time: {tour.startDate}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                          </svg>
                          <span>Arrival Time: {tour.endDate}</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>Reach by yourself...!</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Travelers */}
              <div className="flex items-start mb-4">
                <FaUsers className="text-gray-600 mr-2 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Travelers ({booking.members})</p>
                  <div className="text-sm text-gray-500">
                    {booking.travelers.map((traveler, index) => (
                      <p key={index}>
                        <strong>{traveler.name}:</strong> ({traveler.age} yrs,{" "}
                        {traveler.gender})
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="md:w-1/3 flex flex-col items-center">
              <div className="mb-4">
                <div className="border rounded p-2">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://exploreease.india/ticket/EE-IND-2024-7845`}
                    alt="Ticket QR Code"
                    width="150"
                    height="150"
                  />
                </div>
                <p className="text-sm text-gray-600 text-center mt-2">
                  Scan to download ticket
                </p>
              </div>
              <div className="text-center bg-green-100 p-4 rounded">
                <p className="text-lg font-bold text-green-600">CONFIRMED</p>
                <p className="text-sm text-gray-600">{currentDate}</p>
              </div>
            </div>
          </div>

          {/* Itinerary */}
          <hr className="my-6" />
          <h3 className="text-xl font-bold mb-4">Itinerary Overview</h3>
          <div className="space-y-4">{renderItinerary()}</div>

          {/* Price Section */}
          <hr className="my-6" />
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Amount Paid</p>
              <p className="text-xl font-bold">₹{booking.totalPrice}</p>
              <p className="text-sm text-gray-600">for {booking.members} traveler(s)</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Booked by</p>
              <p className="font-medium">
                {user?.username} {lastname}
              </p>
              <p className="text-sm text-gray-600">on {currentDate}</p>
            </div>
          </div>

          {/* Footer */}
          <hr className="my-6" />
          <div className="text-center text-sm text-gray-600">
            <p>
              Thank you for choosing ExploreEase: India Edition. We wish you a
              pleasant journey!
            </p>
            <p className="mt-1">
              For any assistance, contact us at support@exploreease.india or
              call +91-9876543210
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
