import React, { useState } from 'react';
import { FaCommentDots } from 'react-icons/fa';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Feedback() {
  const [isOpen, setIsOpen] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsOpen(false);
    setSuccess('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    const form = e.target;
    const feedCat = form.feedCat.value;
    const feedComment = form.feedComment.value;
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');

    if (!user || !user.id || !token) {
      setError('Please log in to submit feedback.');
      navigate('/auth');
      return;
    }

    const data = { feedCat, feedComment };

    try {
      const response = await axios.post(
        `http://localhost:9090/api/feedbacks/user/${user.id}`,
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess('Feedback submitted successfully!');
      form.reset();
      window.dispatchEvent(new Event('feedbackSubmitted'));
      setTimeout(handleClose, 1500);
      // console.log('Feedback submitted:', response.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to submit feedback. Please try again.';
      setError(errorMessage);
      console.error('Error submitting feedback:', err);
    }
  };

  return (
    <>
      <div
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center cursor-pointer w-16 h-16 z-[1000] hover:bg-blue-700 transition-colors"
        onClick={handleOpen}
        aria-label="Open feedback form"
      >
        <FaCommentDots className="text-3xl" />
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1100]"
          aria-modal="true"
          role="dialog"
        >
          <div className="bg-white rounded-lg w-full max-w-md mx-4">
            <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-2 rounded-t-lg">
              <h5 className="text-lg font-semibold">Feedback Form</h5>
              <button
                className="text-white text-2xl font-bold hover:text-gray-200"
                onClick={handleClose}
                aria-label="Close feedback form"
              >
                &times;
              </button>
            </div>

            <form id="feedbackForm" onSubmit={handleSubmit} className="px-4 py-4">
              {success && <p className="text-green-600 mb-4 text-center">{success}</p>}
              {error && <p className="text-red-600 mb-4 text-center">{error}</p>}
              <div className="mb-4">
                <label htmlFor="feedCat" className="block text-sm font-medium mb-1 text-gray-700">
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
                  <option value="Complaint">Complaint</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="feedComment" className="block text-sm font-medium mb-1 text-gray-700">
                  Your Comments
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
                  className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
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


//working
// import React, { useState } from 'react';
// import { FaCommentDots } from 'react-icons/fa';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// export default function Feedback() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [success, setSuccess] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleOpen = () => setIsOpen(true);
//   const handleClose = () => {
//     setIsOpen(false);
//     setSuccess('');
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSuccess('');
//     setError('');

//     const form = e.target;
//     const feedCat = form.feedCat.value;
//     const feedComment = form.feedComment.value;
//     const user = JSON.parse(localStorage.getItem('user'));
//     const token = localStorage.getItem('token');

//     if (!user || !user.id || !token) {
//       setError('Please log in to submit feedback.');
//       navigate('/auth');
//       return;
//     }

//     const data = { feedCat, feedComment };

//     try {
//       const response = await axios.post(
//         `http://localhost:9090/api/feedbacks/user/${user.id}`,
//         data,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       setSuccess('Feedback submitted successfully!');
//       form.reset();
//       // Trigger refresh for Testimonials component
//       window.dispatchEvent(new Event('feedbackSubmitted'));
//       setTimeout(handleClose, 1500); // Close modal after showing success
//       // console.log('Feedback submitted:', response.data);
//     } catch (err) {
//       const errorMessage = err.response?.data || 'Failed to submit feedback. Please try again.';
//       setError(errorMessage);
//       console.error('Error submitting feedback:', err);
//     }
//   };

//   return (
//     <>
//       {/* Feedback Icon */}
//       <div
//         className="fixed bottom-5 right-5 bg-blue-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center cursor-pointer w-16 h-16 z-[1000] hover:bg-blue-700 transition-colors"
//         onClick={handleOpen}
//         aria-label="Open feedback form"
//       >
//         <FaCommentDots className="text-3xl" />
//       </div>

//       {/* Feedback Modal */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1100]"
//           aria-modal="true"
//           role="dialog"
//         >
//           <div className="bg-white rounded-lg w-full max-w-md mx-4">
//             {/* Header */}
//             <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-2 rounded-t-lg">
//               <h5 className="text-lg font-semibold">Feedback Form</h5>
//               <button
//                 className="text-white text-2xl font-bold hover:text-gray-200"
//                 onClick={handleClose}
//                 aria-label="Close feedback form"
//               >
//                 &times;
//               </button>
//             </div>

//             {/* Form */}
//             <form id="feedbackForm" onSubmit={handleSubmit} className="px-4 py-4">
//               {success && (
//                 <p className="text-green-600 mb-4 text-center">{success}</p>
//               )}
//               {error && <p className="text-red-600 mb-4 text-center">{error}</p>}
//               <div className="mb-4">
//                 <label
//                   htmlFor="feedCat"
//                   className="block text-sm font-medium mb-1 text-gray-700"
//                 >
//                   Category
//                 </label>
//                 <select
//                   id="feedCat"
//                   name="feedCat"
//                   required
//                   className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="">Select a category</option>
//                   <option value="Suggestion">Suggestion</option>
//                   <option value="Compliment">Compliment</option>
//                   <option value="Complaint">Complaint</option>
//                   <option value="General">General</option>
//                 </select>
//               </div>

//               <div className="mb-4">
//                 <label
//                   htmlFor="feedComment"
//                   className="block text-sm font-medium mb-1 text-gray-700"
//                 >
//                   Your Comments
//                 </label>
//                 <textarea
//                   id="feedComment"
//                   name="feedComment"
//                   rows="4"
//                   required
//                   className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 ></textarea>
//               </div>

//               <div className="flex justify-end gap-2">
//                 <button
//                   type="button"
//                   onClick={handleClose}
//                   className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//                 >
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }