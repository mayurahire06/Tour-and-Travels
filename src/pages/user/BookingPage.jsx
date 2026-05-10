import React, { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useLocation } from "react-router-dom";
// import axios from "axios";

export default function BookingPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [itineraryContent, setItineraryContent] = useState(""); // accrodian for itinerary content

  const [activeAccordion, setActiveAccordion] = useState("add-ons");
  const location = useLocation();
  const booking = location.state?.booking;
  const tp = location.state?.tp || 0;
  const tour = location.state?.tour1 || {};

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/auth");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  useEffect(() => {
    if (tour.itinerary) {
      setItineraryContent(tour.itinerary);
    }
  }, [tour]);

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? "" : section);
  };

const handlePaymentSubmit = () => {
  // Replace with your live payment link
  // const paymentLink = "https://rzp.io/rzp/9hl6GdF"; //previous link
  const paymentLink = "https://rzp.io/rzp/cCOQZcbR"
  
  // Open in new tab
  window.open(paymentLink, "_blank");
  navigate("ticket", { state: { tour, booking } });
};


  // const handlePaymentSubmit = async () => {
  //   try {
  //     // Call backend to create order
  //     const { data } = await axios.post(
  //       "http://localhost:9090/api/payment/order",
  //       {
  //         amount: 500, // ₹500 in paise
  //       }
  //     );

  //     // Parse JSON if backend returns string
  //     const orderData = typeof data === "string" ? JSON.parse(data) : data;

  //     const options = {
  //       key: import.meta.env.VITE_RAZORPAY_KEY, // Use .env variable
  //       amount: orderData.amount,
  //       currency: orderData.currency,
  //       order_id: orderData.id,
  //       name: "Tour and Travels",
  //       description: "Payment for tour booking",
  //       handler: function (response) {
  //         console.log("Payment success:", response);
  //         // Optionally, call backend to verify payment signature
  //       },
  //       theme: {
  //         color: "#3399cc",
  //       },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();
  //   } catch (err) {
  //     alert("Payment failed: " + (err?.message || "Unknown error"));
  //     console.error("Payment failed:", err);
  //   }
  // };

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

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded shadow text-center">
          <h2 className="text-2xl font-bold mb-4">Booking Not Found</h2>
          <p className="mb-4">Please start your booking process again.</p>
          <button
            className="bg-orange-600 text-white px-4 py-2 rounded"
            onClick={() => navigate("/")}
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <br />
      <br />
      <div className="container mx-auto px-4 py-8">
        <div className="review-header text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Preview Your Package
          </h1>
          <p className="text-gray-600">
            Please review all details before proceeding to payment
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Review Details */}
          <div className="flex-1">
            <div className="package-info bg-white p-6 rounded-lg shadow-sm mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {user?.title || "Amazing Tour Package"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="info-item">
                  <p className="text-gray-600">1. Traveler Details</p>
                  <ul className="list-disc pl-5 mt-2">
                    {/* {travelerDetails.map((traveler, idx) => (
                      <li key={idx} className="text-gray-700">
                        {traveler.name}, Age: {traveler.age}, Gender: {traveler.gender}
                      </li>
                    ))} */}
                    {booking.travelers.map((t) => (
                      <li key={t.id} className="text-gray-700">
                        {t.name}, Age: {t.age}, Gender: {t.gender}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="info-item">
                  <p className="text-gray-600">2. Package Add-ons</p>
                </div>
                <div className="info-item">
                  <p className="text-gray-600">
                    3. Package Itinerary & Inclusions
                  </p>
                </div>
                <div className="info-item">
                  <p className="text-gray-600">4. Cancellation & Date Change</p>
                </div>
              </div>
            </div>

            {/* Package Add-Ons */}
            <div
              className={`accordion bg-white rounded-lg shadow-sm mb-4 ${
                activeAccordion === "add-ons" ? "active" : ""
              }`}
            >
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("add-ons")}
              >
                <h3 className="text-lg font-semibold">Package Add-Ons</h3>
                {activeAccordion === "add-ons" ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </div>
              {activeAccordion === "add-ons" && (
                <div className="accordion-content p-4">
                  <div className="addon-item flex justify-between">
                    <span>Premium Transport Upgrade</span>
                    <span>₹0</span>
                  </div>
                  <div className="addon-item flex justify-between">
                    <span>Additional Activities</span>
                    <span>₹0</span>
                  </div>
                  <div className="addon-item flex justify-between font-semibold">
                    <span>Total Add-Ons</span>
                    <span>₹0</span>
                  </div>
                </div>
              )}
            </div>

            {/* Package Itinerary & Inclusions */}
            <div
              className={`accordion bg-white rounded-lg shadow-sm mb-4 ${
                activeAccordion === "itinerary" ? "active" : ""
              }`}
            >
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("itinerary")}
              >
                <h3 className="text-lg font-semibold">
                  Package Itinerary & Inclusions
                </h3>
                {activeAccordion === "itinerary" ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </div>
              {activeAccordion === "itinerary" && (
                <div className="accordion-content p-4">
                  <h4 className="text-lg font-semibold mb-2">Itinerary</h4>
                  <div id="itineraryContent">{renderItinerary()}</div>
                  <h4 className="text-lg font-semibold mb-2 mt-4">
                    Inclusions
                  </h4>
                  <ul className="list-disc pl-5">
                    <li>Hotel accommodation with breakfast</li>
                    <li>Airport transfers</li>
                    <li>Sightseeing as per itinerary</li>
                    <li>English speaking tour guide</li>
                    <li>All taxes and service charges</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Cancellation & Date Change */}
            <div
              className={`accordion bg-white rounded-lg shadow-sm mb-4 ${
                activeAccordion === "cancellation" ? "active" : ""
              }`}
            >
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("cancellation")}
              >
                <h3 className="text-lg font-semibold">
                  Cancellation & Date Change
                </h3>
                {activeAccordion === "cancellation" ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </div>
              {activeAccordion === "cancellation" && (
                <div className="accordion-content p-4">
                  <div className="cancellation-policy">
                    <h4 className="text-lg font-semibold mb-2">
                      Cancellation Policy
                    </h4>
                    <p>- Free cancellation up to 2 days before the trip</p>
                    <p>
                      - 50% refund for cancellations 3-7 days before the trip
                    </p>
                    <p>
                      - No refund for cancellations less than 3 days before the
                      trip
                    </p>
                  </div>
                  <div className="cancellation-policy mt-4">
                    <h4 className="text-lg font-semibold mb-2">
                      Date Change Policy
                    </h4>
                    <p>- Free date change up to 10 days before the trip</p>
                    <p>
                      - ₹1000 fee for date changes 5-10 days before the trip
                    </p>
                    <p>
                      - ₹2500 fee for date changes less than 5 days before the
                      trip
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Payment Sidebar */}
          <div className="payment-sidebar lg:w-1/3">
            <div className="payment-card bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Price Details</h3>
              <div className="price-breakdown space-y-2">
                {/* Base Price */}
                <div className="price-item flex justify-between">
                  <span>Base Price</span>
                  {/* Show the original price before discount */}
                  <span>₹{tp}</span>
                </div>

                {/* Add-ons */}
                <div className="price-item flex justify-between">
                  <span>Add-Ons</span>
                  <span>₹0</span>
                </div>

                {/* Taxes & Fees */}
                <div className="price-item flex justify-between">
                  <span>Taxes & Fees</span>
                  <span>₹0</span>
                </div>

                {/* Transport Charges */}
                <div className="price-item flex justify-between">
                  <span>
                    Transport Charges ({booking.transportation || "None"})
                  </span>
                  <span>
                    ₹
                    {booking.transportation === null ||
                    booking.transportation === "none"
                      ? 0
                      : booking.transportationCharges || "Included"}
                  </span>
                </div>

                {/* Total Amount */}
                <div className="price-total flex justify-between font-semibold text-lg mt-4 border-t pt-2">
                  <span>Total Amount</span>
                  <span>₹{booking.totalPrice.toFixed(0)}</span>
                </div>
              </div>

              <button
                id="proceed-btn"
                className="w-full py-3 my-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
                onClick={handlePaymentSubmit}
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
