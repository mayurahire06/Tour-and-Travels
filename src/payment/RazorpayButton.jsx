//no need because we're simulating payment in BookingPage itself
// import axios from "axios";

// const RazorpayButton = ({ amount = 50000, onSuccess }) => {
//   const handlePayment = async () => {
//     try {
//       // Create order on backend
//       const { data } = await axios.post("http://localhost:9090/api/payment/order", {
//         amount, // amount in paise
//       });

//       const options = {
//         key: import.meta.env.VITE_RAZORPAY_KEY, // Razorpay key from .env
//         amount: data.amount,
//         currency: data.currency,
//         order_id: data.id,
//         name: "Tour and Travels",
//         description: "Web Payment",
//         handler: async function (response) {
//           // Verify payment on backend
//           const verifyRes = await axios.post("http://localhost:9090/api/payment/verify", {
//             ...response,
//             order_id: data.id,
//           });
//           if (verifyRes.data.success) {
//             alert("Payment successful!");
//             if (onSuccess) onSuccess(response);
//           } else {
//             alert("Payment verification failed!");
//           }
//         },
//         prefill: {
//           name: "Customer Name",
//           email: "customer@email.com",
//           contact: "9999999999",
//         },
//         theme: { color: "#F37254" },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (err) {
//       alert("Payment failed. Please try again.", err);
//     }
//   };

//   return (
//     <button onClick={handlePayment} className="bg-orange-600 text-white px-4 py-2 rounded">
//       Pay ₹{amount / 100}
//     </button>
//   );
// };

// export default RazorpayButton;
