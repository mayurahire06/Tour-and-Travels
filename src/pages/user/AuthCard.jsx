// import React, { useState } from 'react';
// import RegisterTab from '../../components/user/RegisterTab';
// import LoginTab from '../../components/user/LoginTab';

// const AuthCard = () => {
//   const [activeTab, setActiveTab] = useState('login');
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [successMessage, setSuccessMessage] = useState(null);

//   const handleTabChange = (tab) => {
//     setActiveTab(tab);
//     // Clear messages when switching tabs
//     setErrorMessage(null);
//     setSuccessMessage(null);
//   };

//     const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // send data to Spring Boot
//       const response = await axios.post("http://localhost:9090/api/users/login", form);
//       console.log("Server Response:", response.data);
//     } catch (error) {
//       console.error("Error:", error);
//     }
//   };


//   const SvgLogo = () => (
//     <svg className="w-56 h-auto" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">
//       {/* Mountain Shape */}
//       <path d="M75,80 L40,30 L60,55 L90,15 L120,55 L140,30 L160,80 Z" fill="#4CAF50" />
//       {/* Sun */}
//       <circle cx="140" cy="25" r="15" fill="#FFC107" />
//       {/* Text */}
//       <text x="170" y="45" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#2E3B4E">Explore</text>
//       <text x="170" y="70" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#2E3B4E">Ease</text>
//       <text x="240" y="70" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#1976D2">India</text>
//       {/* Decorative line */}
//       <path d="M170,75 L330,75" stroke="#2E3B4E" strokeWidth="2" />
//     </svg>
//   );

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-100 font-poppins">
//       <div className="container mx-auto px-4">
//         <div className="mx-auto max-w-lg overflow-hidden rounded-[20px] bg-white bg-opacity-95 shadow-[0_8px_32px_rgba(31,38,135,0.37)] backdrop-blur-sm md:max-w-xl lg:max-w-2xl">
//           <div className="p-6 md:p-8">
//             {/* Logo */}
//             <div className="logo-container text-center mb-6 pt-4">
//               <SvgLogo />
//             </div>
//             <p className="tag-line text-center text-gray-700 text-base italic mb-8">
//               Discover India's Beauty with Ease
//             </p>

//             {/* Tabs Navigation */}
//             <div className="flex justify-center mb-8">
//               <button
//                 onClick={() => handleTabChange('login')}
//                 className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
//                   activeTab === 'login'
//                     ? 'bg-gradient-to-r from-blue-600 to-blue-900 text-white'
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 {/* Sign In Icon SVG */}
//                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="inline-block w-4 h-4 mr-2">
//                   <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5A1.5 1.5 0 0 0 7.5 20.25h13.5a1.5 1.5 0 0 0 1.5-1.5V5.25A1.5 1.5 0 0 0 21 3.75H7.5Zm12.72 9.07a.75.75 0 0 1-1.06 0L15 9.81v6.19a.75.75 0 0 1-1.5 0v-6.19l-4.19 4.19a.75.75 0 1 1-1.06-1.06l5.5-5.5a.75.75 0 0 1 1.06 0l5.5 5.5a.75.75 0 0 1 0 1.06Z" clipRule="evenodd" />
//                 </svg>
//                 Login
//               </button>
//               <button
//                 onClick={() => handleTabChange('register')}
//                 className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
//                   activeTab === 'register'
//                     ? 'bg-gradient-to-r from-blue-600 to-blue-900 text-white'
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 {/* User Plus Icon SVG */}
//                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="inline-block w-4 h-4 mr-2">
//                   <path d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" />
//                 </svg>
//                 Register
//               </button>
//             </div>
            
//             {/* Tabs Content */}
//             <div>
//               {/* Message Display Area */}
//               {errorMessage && (
//                 <div className="mt-4 p-4 text-center text-red-700 bg-red-100 rounded-lg">
//                   {/* Exclamation Circle SVG */}
//                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="inline-block w-4 h-4 mr-2">
//                     <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 10.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
//                   </svg>
//                   {errorMessage}
//                 </div>
//               )}
//               {successMessage && (
//                 <div className="mt-4 p-4 text-center text-green-700 bg-green-100 rounded-lg">
//                   {/* Exclamation Circle SVG */}
//                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="inline-block w-4 h-4 mr-2">
//                     <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 10.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
//                   </svg>
//                   {successMessage}
//                 </div>
//               )}

//               {activeTab === 'login' && <LoginTab />}
//               {activeTab === 'register' && <RegisterTab />}
//             </div>

//             <div className="footer-text text-center text-gray-500 text-sm mt-4 pt-4">
//               <p>ExploreEaseIndia © 2025 - Your Gateway to Incredible India</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthCard;
