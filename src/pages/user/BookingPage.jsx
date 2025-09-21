import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
// import Navbar from "./includes/Navbar1"; // Assuming you have a Navbar component

export default function BookingPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [travelerDetails, setTravelerDetails] = useState([]);
  const [itineraryContent, setItineraryContent] = useState("");
  const [tourMembers, setTourMembers] = useState(0);
  const [transportType, setTransportType] = useState("");
  const [transportPrice, setTransportPrice] = useState(0);
  const [basePrice, setBasePrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("credit-card");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState("traveler-details");

  // Mock session data (replace with actual context or API calls)
  useEffect(() => {
    // Check for user authentication (replace session with localStorage or context)
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/auth");
      return;
    }
    setUser(JSON.parse(storedUser));

    // Mock session attributes (replace with actual data source)
    const mockSessionData = {
      itineraryContent: "Day 1: Arrival\n- Arrive at destination\n- Check-in to hotel\n**Welcome dinner\n\nDay 2: Sightseeing\n- Visit landmarks\n- Local market tour",
      travelerDetails: JSON.stringify([
        { name: "John Doe", age: "30", gender: "Male" },
        { name: "Jane Doe", age: "28", gender: "Female" },
      ]),
      members: "2",
      transportType: "bus",
      transportationPrice: 5000,
      title: "Amazing Tour Package",
      basePrice: 10000,
      formattedTotalPrice: 15000,
    };

    setItineraryContent(mockSessionData.itineraryContent);
    try {
      setTravelerDetails(JSON.parse(mockSessionData.travelerDetails));
    } catch (e) {
      console.error("Error parsing traveler details:", e);
      setTravelerDetails([]);
    }
    setTourMembers(parseInt(mockSessionData.members) || 0);
    setTransportType(mockSessionData.transportType || "");
    setTransportPrice(mockSessionData.transportationPrice || 0);
    setBasePrice(mockSessionData.basePrice || 0);
    setTotalPrice(mockSessionData.formattedTotalPrice || 0);
  }, [navigate]);

  // Handle accordion toggle
  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? "" : section);
  };

  // Handle payment method selection
  const handlePaymentMethodChange = (method) => {
    setSelectedPaymentMethod(method);
  };

  // Handle modal open/close
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Handle form submission (mock submission to TicketsServlet)
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission to /TicketsServlet
    console.log(`Submitting payment with method: ${selectedPaymentMethod}`);
    // Replace with actual API call to your backend
    navigate("/confirmation"); // Redirect to a confirmation page
  };

  // Render itinerary content
  const renderItinerary = () => {
    if (!itineraryContent) {
      return <p className="text-gray-500">No itinerary information available for this tour.</p>;
    }

    const days = itineraryContent.split("\n\n").filter((day) => day.trim() !== "");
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
              const cleanActivity = isHighlight ? activity.substring(2).trim() : activity;
              return (
                <div
                  key={idx}
                  className={`activity-item ${isHighlight ? "font-semibold text-gray-800" : "text-gray-600"}`}
                >
                  {isHighlight ? (
                    <span className="bg-yellow-100 px-2 py-1 rounded">{cleanActivity}</span>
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

  // Render payment modal based on selected payment method
  const renderPaymentModal = () => {
    switch (selectedPaymentMethod) {
      case "credit-card":
        return (
          <div className="modal-content p-6 bg-white rounded-lg shadow-xl">
            <span className="close text-2xl cursor-pointer" onClick={closeModal}>
              &times;
            </span>
            <h2 className="text-xl font-bold mb-4">Enter Credit/Debit Card Details</h2>
            <form onSubmit={handlePaymentSubmit}>
              <label htmlFor="card-number" className="block mb-2">
                Card Number
              </label>
              <input
                type="number"
                id="card-number"
                pattern="^\d{13,19}$"
                title="Please enter a 13 to 19-digit number."
                defaultValue="1234567891234"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <label htmlFor="cvv" className="block mb-2">
                CVV
              </label>
              <input
                type="number"
                id="cvv"
                pattern="^\d{3,4}$"
                title="CVV must be 3 or 4 digits."
                defaultValue="123"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <label htmlFor="cardholder-name" className="block mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                id="cardholder-name"
                title="Cardholder name is required."
                defaultValue="Mayur Ahire"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <button
                type="submit"
                className="w-full py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
              >
                Submit
              </button>
            </form>
          </div>
        );
      case "upi":
        return (
          <div className="modal-content p-6 bg-white rounded-lg shadow-xl">
            <span className="close text-2xl cursor-pointer" onClick={closeModal}>
              &times;
            </span>
            <h2 className="text-xl font-bold mb-4">Enter UPI Details</h2>
            <form onSubmit={handlePaymentSubmit}>
              <label htmlFor="upi-id" className="block mb-2">
                UPI ID
              </label>
              <input
                type="text"
                id="upi-id"
                pattern=".+@.+"
                title="Please enter a valid UPI ID."
                defaultValue="mayur@paytm"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <label htmlFor="upi-pin" className="block mb-2">
                PIN
              </label>
              <input
                type="password"
                id="upi-pin"
                pattern="^\d{4}$|^\d{6}$"
                title="Please enter a 4 or 6-digit PIN."
                defaultValue="123456"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <button
                type="submit"
                className="w-full py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
              >
                Submit
              </button>
            </form>
          </div>
        );
      case "net-banking":
        return (
          <div className="modal-content p-6 bg-white rounded-lg shadow-xl">
            <span className="close text-2xl cursor-pointer" onClick={closeModal}>
              &times;
            </span>
            <h2 className="text-xl font-bold mb-4">Enter Net Banking Credentials</h2>
            <form onSubmit={handlePaymentSubmit}>
              <label htmlFor="bank-name" className="block mb-2">
                Bank Name
              </label>
              <select id="bank-name" className="w-full p-2 border rounded mb-4" required>
                <option value="">Select Bank</option>
                <option value="sbi">SBI</option>
                <option value="icici">ICICI</option>
                <option value="hdfc">HDFC</option>
              </select>
              <label htmlFor="username" className="block mb-2">
                Account Number
              </label>
              <input
                type="number"
                id="username"
                pattern="^\d{10}$"
                title="Account number must be exactly 10 digits."
                defaultValue="1234567890"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <label htmlFor="password" className="block mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                pattern="^\d{6}$"
                defaultValue="123456"
                className="w-full p-2 border rounded mb-4"
                required
              />
              <button
                type="submit"
                className="w-full py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
              >
                Submit
              </button>
            </form>
          </div>
        );
      case "wallet":
        return (
          <div className="modal-content p-6 bg-white rounded-lg shadow-xl">
            <span className="close text-2xl cursor-pointer" onClick={closeModal}>
              &times;
            </span>
            <h2 className="text-xl font-bold mb-4">Enter Wallet Details</h2>
            <form onSubmit={handlePaymentSubmit}>
              <label htmlFor="wallet-provider" className="block mb-2">
                Wallet Provider
              </label>
              <select
                id="wallet-provider"
                className="w-full p-2 border rounded mb-4"
                required
                onChange={(e) => {
                  const provider = e.target.value;
                  const walletFields = document.getElementById("wallet-fields");
                  walletFields.innerHTML = "";
                  if (provider === "paytm" || provider === "phonepe") {
                    walletFields.innerHTML = `
                      <label htmlFor="phone" class="block mb-2">Phone Number</label>
                      <input type="number" id="phone" pattern="^\\d{10}$" title="Phone number must be 10 digits" value="9876543210" class="w-full p-2 border rounded mb-4" required />
                      <label htmlFor="password" class="block mb-2">${provider === "phonepe" ? "PIN" : "Password"}</label>
                      <input type="password" id="password" value="123456" class="w-full p-2 border rounded mb-4" required />
                    `;
                  } else if (provider === "googlepay") {
                    walletFields.innerHTML = `
                      <label htmlFor="email" class="block mb-2">Email</label>
                      <input type="email" id="email" value="mayur@gmail.com" class="w-full p-2 border rounded mb-4" required />
                      <label htmlFor="password" class="block mb-2">Password</label>
                      <input type="password" id="password" value="123456" class="w-full p-2 border rounded mb-4" required />
                    `;
                  }
                }}
              >
                <option value="">Select Provider</option>
                <option value="paytm">Paytm</option>
                <option value="phonepe">PhonePe</option>
                <option value="googlepay">Google Pay</option>
              </select>
              <div id="wallet-fields"></div>
              <button
                type="submit"
                className="w-full py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
              >
                Submit
              </button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };



  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <br></br>
      <br></br>

      <div className="container mx-auto px-4 py-8">
        <div className="review-header text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Preview Your Package</h1>
          <p className="text-gray-600">Please review all details before proceeding to payment</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Review Details */}
          <div className="flex-1">
            <div className="package-info bg-white p-6 rounded-lg shadow-sm mb-6">
              <h2 className="text-2xl font-bold text-gray-800">{user?.title || "Amazing Tour Package"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="info-item">
                  <p className="text-gray-600">1. Traveler Details</p>
                </div>
                <div className="info-item">
                  <p className="text-gray-600">2. Package Add-ons</p>
                </div>
                <div className="info-item">
                  <p className="text-gray-600">3. Package Itinerary & Inclusions</p>
                </div>
                <div className="info-item">
                  <p className="text-gray-600">4. Cancellation & Date Change</p>
                </div>
              </div>
            </div>

            {/* Accordion Sections */}
            {/* Traveler Details */}
            <div className={`accordion bg-white rounded-lg shadow-sm mb-4 ${activeAccordion === "traveler-details" ? "active" : ""}`}>
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("traveler-details")}
              >
                <h3 className="text-lg font-semibold">Traveler Details</h3>
                {activeAccordion === "traveler-details" ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              {activeAccordion === "traveler-details" && (
                <div className="accordion-content p-4">
                  <h3 className="text-lg font-semibold mb-2">Traveler Details</h3>
                  <ul className="list-disc pl-5">
                    {travelerDetails.map((traveler, index) => (
                      <li key={index} className="text-gray-700">
                        <strong>Name:</strong> {traveler.name}, <strong>Age:</strong> {traveler.age},{" "}
                        <strong>Gender:</strong> {traveler.gender}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Package Add-Ons */}
            <div className={`accordion bg-white rounded-lg shadow-sm mb-4 ${activeAccordion === "add-ons" ? "active" : ""}`}>
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("add-ons")}
              >
                <h3 className="text-lg font-semibold">Package Add-Ons</h3>
                {activeAccordion === "add-ons" ? <FaChevronUp /> : <FaChevronDown />}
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
            <div className={`accordion bg-white rounded-lg shadow-sm mb-4 ${activeAccordion === "itinerary" ? "active" : ""}`}>
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("itinerary")}
              >
                <h3 className="text-lg font-semibold">Package Itinerary & Inclusions</h3>
                {activeAccordion === "itinerary" ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              {activeAccordion === "itinerary" && (
                <div className="accordion-content p-4">
                  <h4 className="text-lg font-semibold mb-2">Itinerary</h4>
                  <div id="itineraryContent">{renderItinerary()}</div>
                  <h4 className="text-lg font-semibold mb-2 mt-4">Inclusions</h4>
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
            <div className={`accordion bg-white rounded-lg shadow-sm mb-4 ${activeAccordion === "cancellation" ? "active" : ""}`}>
              <div
                className="accordion-header flex justify-between items-center p-4 cursor-pointer"
                onClick={() => toggleAccordion("cancellation")}
              >
                <h3 className="text-lg font-semibold">Cancellation & Date Change</h3>
                {activeAccordion === "cancellation" ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              {activeAccordion === "cancellation" && (
                <div className="accordion-content p-4">
                  <div className="cancellation-policy">
                    <h4 className="text-lg font-semibold mb-2">Cancellation Policy</h4>
                    <p>- Free cancellation up to 7 days before the trip</p>
                    <p>- 50% refund for cancellations 3-7 days before the trip</p>
                    <p>- No refund for cancellations less than 3 days before the trip</p>
                  </div>
                  <div className="cancellation-policy mt-4">
                    <h4 className="text-lg font-semibold mb-2">Date Change Policy</h4>
                    <p>- Free date change up to 10 days before the trip</p>
                    <p>- ₹1000 fee for date changes 5-10 days before the trip</p>
                    <p>- ₹2500 fee for date changes less than 5 days before the trip</p>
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
                <div className="price-item flex justify-between">
                  <span>Base Price</span>
                  <span>₹{basePrice}</span>
                </div>
                <div className="price-item flex justify-between">
                  <span>Add-Ons</span>
                  <span>₹0</span>
                </div>
                <div className="price-item flex justify-between">
                  <span>Taxes & Fees</span>
                  <span>₹0</span>
                </div>
                <div className="price-item flex justify-between">
                  <span>Transport Charges ({transportType || "None"})</span>
                  <span>₹{transportType === "none" ? 0 : transportPrice}</span>
                </div>
                <div className="price-total flex justify-between font-semibold text-lg mt-4 border-t pt-2">
                  <span>Total Amount</span>
                  <span>₹{totalPrice}</span>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div
                  className={`payment-option flex items-center p-2 rounded cursor-pointer ${
                    selectedPaymentMethod === "credit-card" ? "bg-orange-100" : ""
                  }`}
                  onClick={() => handlePaymentMethodChange("credit-card")}
                >
                  <input
                    type="radio"
                    id="credit-card"
                    name="payment-method"
                    checked={selectedPaymentMethod === "credit-card"}
                    onChange={() => handlePaymentMethodChange("credit-card")}
                    className="mr-2"
                  />
                  <label htmlFor="credit-card" className="cursor-pointer">
                    Credit/Debit Card
                  </label>
                </div>
                <div
                  className={`payment-option flex items-center p-2 rounded cursor-pointer ${
                    selectedPaymentMethod === "upi" ? "bg-orange-100" : ""
                  }`}
                  onClick={() => handlePaymentMethodChange("upi")}
                >
                  <input
                    type="radio"
                    id="upi"
                    name="payment-method"
                    checked={selectedPaymentMethod === "upi"}
                    onChange={() => handlePaymentMethodChange("upi")}
                    className="mr-2"
                  />
                  <label htmlFor="upi" className="cursor-pointer">
                    UPI
                  </label>
                </div>
                <div
                  className={`payment-option flex items-center p-2 rounded cursor-pointer ${
                    selectedPaymentMethod === "net-banking" ? "bg-orange-100" : ""
                  }`}
                  onClick={() => handlePaymentMethodChange("net-banking")}
                >
                  <input
                    type="radio"
                    id="net-banking"
                    name="payment-method"
                    checked={selectedPaymentMethod === "net-banking"}
                    onChange={() => handlePaymentMethodChange("net-banking")}
                    className="mr-2"
                  />
                  <label htmlFor="net-banking" className="cursor-pointer">
                    Net Banking
                  </label>
                </div>
                <div
                  className={`payment-option flex items-center p-2 rounded cursor-pointer ${
                    selectedPaymentMethod === "wallet" ? "bg-orange-100" : ""
                  }`}
                  onClick={() => handlePaymentMethodChange("wallet")}
                >
                  <input
                    type="radio"
                    id="wallet"
                    name="payment-method"
                    checked={selectedPaymentMethod === "wallet"}
                    onChange={() => handlePaymentMethodChange("wallet")}
                    className="mr-2"
                  />
                  <label htmlFor="wallet" className="cursor-pointer">
                    Wallet
                  </label>
                </div>
                <button
                  id="proceed-btn"
                  className="w-full py-3 bg-orange-600 text-white rounded-md hover:bg-orange-700"
                  onClick={openModal}
                >
                  Proceed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          {renderPaymentModal()}
        </div>
      )}
    </div>
  );
}