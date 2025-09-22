import React, { useState, useMemo, useEffect } from "react";
import { FaMapMarkerAlt, FaInfoCircle } from "react-icons/fa";
import { useTours } from "@/context/ToursContext";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function TourDetailsPage() {
  const { tours, loading } = useTours();
  const { tourId } = useParams();
  const navigate = useNavigate();

  // Find the tour
  const tour = tours.find((t) => t.id.toString() === tourId);
  // console.log("Tour found from tour details page:  ", tour);

  // State
  const [selectedImage, setSelectedImage] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [selectedTransport, setSelectedTransport] = useState("none");
  const [isTravelerModalOpen, setIsTravelerModalOpen] = useState(false);
  const [travelerDetails, setTravelerDetails] = useState([
    { name: "", age: "", gender: "" },
  ]);
  const [error, setError] = useState(""); // Add error state for validation

  // Update selected image when tour changes
  useEffect(() => {
    if (tour && tour.images.length > 0) {
      setSelectedImage(tour.images[0].filePath);
    }
  }, [tour]);

  // Update travelerDetails array when travelers count changes
  useEffect(() => {
    setTravelerDetails((prev) => {
      const arr = [...prev];
      while (arr.length < travelers) arr.push({ name: "", age: "", gender: "" });
      while (arr.length > travelers) arr.pop();
      return arr;
    });
  }, [travelers]);

  // Memoized total price
  const totalPrice = useMemo(() => {
    if (!tour) return 0;
    // const transportPrice = selectedTransport === tour.transportation ? tour.tdPrice : 0;
    // return (tour.tdPrice + transportPrice) * travelers;
    return (tour.tdPrice) * travelers;
  // }, [travelers, selectedTransport, tour]);
  }, [travelers, tour]);

  // Format currency
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN").format(amount);

  const handleTransportChange = (e) => {
    setSelectedTransport(e.target.value);
  };

  // Handle input change for traveler details
  const handleTravelerDetailChange = (idx, field, value) => {
    setTravelerDetails((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, [field]: value } : t))
    );
  };

  // Related Tours (same destination, different id)
  const relatedTours = useMemo(() => {
    if (!tour) return [];
    return tours
      .filter((t) => t.destination === tour.destination && t.id !== tour.id)
      .slice(0, 4);
  }, [tours, tour]);

  // Validate traveler details
  const validateTravelerDetails = () => {
    for (let i = 0; i < travelerDetails.length; i++) {
      const traveler = travelerDetails[i];
      if (!traveler.name || !traveler.age || !traveler.gender) {
        return `Please fill out all details for Traveler ${i + 1}.`;
      }
      if (isNaN(traveler.age) || traveler.age <= 0) {
        return `Please enter a valid age for Traveler ${i + 1}.`;
      }
    }
    return "";
  };

  // Function to handle booking
  const handleBooking = async () => {
    // Validate traveler details
    const validationError = validateTravelerDetails();
    if (validationError) {
      setError(validationError);
      return;
    }

    // Clear any previous errors
    setError("");

    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        setError("User not logged in. Please log in to book a tour.");
        navigate("/auth");
        return;
      }

      // Validate tourId
      if (!tourId) {
        setError("Invalid tour ID. Please select a valid tour.");
        return;
      }

      // Prepare payload for the backend, matching BookingDTO
      const payload = {
        userId: parseInt(userId),
        tourId: parseInt(tourId), // Include tourId
        members: travelers,
        bookingDate: tour.startDate,
        totalPrice: totalPrice, // Include totalPrice
        transportation: selectedTransport === "none" ? null : selectedTransport, // Include transportation
        travelers: travelerDetails.map((traveler) => ({
          name: traveler.name,
          age: parseInt(traveler.age),
          gender: traveler.gender,
        })),
      };

      // Send POST request to backend
      const response = await fetch("http://localhost:9090/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      });

      // console.log("Booking response: ", response);
      // console.log("Booking response status:", response.status); // Log status for debugging


      if (response.ok) {
        const data = await response.json();
        // console.log("Booking successful: ", data); // Log for debugging
        // Redirect to payment page with booking ID
        // navigate(`booking/${data.id}`, { state: { booking: data, totalPrice } });
        navigate(`booking/${data.id}`, { state: { booking: data, tp: totalPrice, tour1:tour } });
      } else {
        const errorData = await response.json();
        console.error("Backend error:", errorData); // Log for debugging
        setError(errorData.message || "Booking failed. Please try again.");
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
      console.error("Booking error:", error);
    }
  };

  // Loading state
  if (loading) return <p>Loading tour details...</p>;
  // Not found state
  if (!tour) return <p>Tour not found.</p>;

  return (
    <div className="bg-gray-50 py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Tour Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm mb-10">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              {tour.title}
            </h1>
            <p className="text-gray-600 mt-2 flex items-center">
              <FaMapMarkerAlt className="mr-2 text-gray-400" />
              {tour.source}
              {/* {console.log(" source from tour context in tour details page ", tour.source)} */}
            </p>
            <b>To</b>
            <p className="text-gray-600 mt-2 flex items-center">
              <FaMapMarkerAlt className="mr-2 text-gray-400" />
              {tour.destination}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 p-6 gap-6">
            {/* Image Thumbnails */}
            <div className="md:col-span-2">
              <div className="grid grid-cols-4 md:grid-cols-1 gap-3">
                {tour.images.map((img, index) => (
                  <div
                    key={index}
                    className={`cursor-pointer transition-all duration-300 rounded-lg overflow-hidden ${
                      selectedImage === img.filePath
                        ? "ring-2 ring-orange-500 ring-offset-2"
                        : ""
                    }`}
                    onClick={() => setSelectedImage(img.filePath)}
                  >
                    <img
                      src={`http://localhost:9090${img.filePath}`}
                      alt={`Tour thumbnail ${index + 1}`}
                      className="h-24 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Main Image */}
            <div className="md:col-span-5 h-96 md:h-auto border border-gray-200 rounded-lg overflow-hidden bg-gray-100">
              {selectedImage && (
                <img
                  src={`http://localhost:9090${selectedImage}`}
                  alt="Selected tour view"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Booking Information */}
            <div className="md:col-span-5 border border-gray-200 rounded-lg p-6 bg-gray-50 flex flex-col">
              <div className="space-y-6">
                <div>
                  <p className="text-2xl font-bold text-gray-800">
                    <del className="text-gray-400 font-normal text-xl mr-2">
                      ₹{formatCurrency(tour.price)}
                    </del>
                    ₹{formatCurrency(tour.tdPrice)}
                  </p>
                  <p className="text-sm text-orange-600 underline">
                    Lowest Price Guarantee
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tour Date
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 bg-white border border-gray-300 rounded-md text-gray-500 cursor-not-allowed"
                    value={tour.startDate}
                    disabled
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Travelers
                  </label>
                  <div className="flex items-center justify-between border border-gray-300 rounded-md p-3 bg-white">
                    <span className="text-gray-700">
                      {travelers} {travelers > 1 ? "travelers" : "traveler"}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Transportation
                  </label>
                  <select
                    onChange={handleTransportChange}
                    value={selectedTransport}
                    className="w-full p-2 border border-gray-300 rounded-md bg-white"
                  >
                    <option value="none">Select Transportation</option>
                    {tour.transportation && (
                      <option value={tour.transportation}>
                        {tour.transportation}
                      </option>
                    )}
                  </select>
                </div>

                <div className="text-sm text-gray-600 border-t border-gray-200 pt-4 space-y-1">
                  <div className="flex justify-between">
                    <span>Base Price (x{travelers}):</span>
                    <span>₹{formatCurrency(tour.tdPrice * travelers)}</span>
                  </div>
                  {selectedTransport !== "none" && (
                    <div className="flex justify-between">
                      <span>Transportation (x{travelers}):</span>
                      <span>₹{formatCurrency(tour.tdPrice * travelers)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-gray-200 text-gray-800">
                    <span>Total:</span>
                    <span>₹{formatCurrency(totalPrice)}</span>
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-red-600 text-center">{error}</p>
                )}

                <button
                  type="button"
                  className="w-full py-3 bg-orange-600 text-white rounded-md font-semibold hover:bg-orange-700 transition-colors shadow"
                  onClick={() => setIsTravelerModalOpen(true)}
                >
                  Add Details & Book
                </button>
                <p className="text-xs text-center text-gray-500">
                  Free cancellation up to 24 hours before experience start
                </p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 space-y-4">
            <div className="flex items-start">
              <FaInfoCircle className="text-blue-500 mt-1 mr-3 flex-shrink-0" />
              <p className="text-gray-700">{tour.description}</p>
            </div>
            <div className="flex items-start">
              <FaMapMarkerAlt className="text-red-400 mt-1 mr-3 flex-shrink-0" />
              <p className="text-gray-700 font-medium">{tour.destination}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Tours Section */}
      {relatedTours.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <h2 className="text-2xl font-bold text-gray-800">
                More Packages You Might Like
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedTours.map((relatedTour) => (
                  <div
                    key={relatedTour.id}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
                  >
                    <img
                      src={`http://localhost:9090${relatedTour.images[0]?.filePath}`}
                      alt={relatedTour.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800 mb-1 truncate">
                        {relatedTour.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <span className="mr-3 flex items-center">
                          <FaMapMarkerAlt className="mr-1" />{" "}
                          {relatedTour.destination}
                        </span>
                      </div>
                      <div className="flex justify-between items-center mt-3">
                        <div>
                          <span className="text-xs text-gray-500">from</span>
                          <p className="text-orange-600 font-bold">
                            ₹{formatCurrency(relatedTour.tdPrice)}
                          </p>
                        </div>
                        <Link
                          to={`/tours/${relatedTour.id}`}
                          className="px-4 py-2 bg-orange-600 text-white text-sm rounded-md hover:bg-orange-700 transition-colors font-semibold"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Traveler Selection & Details Modal */}
      {isTravelerModalOpen && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-30 flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4 text-center">
              Traveler Details
            </h3>
            <div className="flex items-center justify-center gap-6 my-6">
              <button
                onClick={() => setTravelers(Math.max(1, travelers - 1))}
                className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold hover:bg-gray-300 transition-colors"
              >
                -
              </button>
              <span className="text-3xl font-bold w-16 text-center">
                {travelers}
              </span>
              <button
                onClick={() =>
                  setTravelers(Math.min(tour.capacity, travelers + 1))
                }
                className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold hover:bg-gray-300 transition-colors"
              >
                +
              </button>
            </div>
            <p className="text-sm text-gray-500 text-center mb-6">
              Maximum {tour.capacity} travelers allowed
            </p>
            {error && (
              <p className="text-sm text-red-600 text-center mb-4">{error}</p>
            )}
            <div className="space-y-4">
              {travelerDetails.map((traveler, idx) => (
                <div key={idx} className="border p-3 rounded mb-2">
                  <h4 className="font-semibold mb-2">Traveler {idx + 1}</h4>
                  <input
                    type="text"
                    placeholder="Name"
                    value={traveler.name}
                    onChange={(e) =>
                      handleTravelerDetailChange(idx, "name", e.target.value)
                    }
                    className="w-full mb-2 p-2 border rounded"
                  />
                  <input
                    type="number"
                    placeholder="Age"
                    value={traveler.age}
                    onChange={(e) =>
                      handleTravelerDetailChange(idx, "age", e.target.value)
                    }
                    className="w-full mb-2 p-2 border rounded"
                  />
                  <select
                    value={traveler.gender}
                    onChange={(e) =>
                      handleTravelerDetailChange(idx, "gender", e.target.value)
                    }
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setIsTravelerModalOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleBooking}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                Confirm & Book
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}