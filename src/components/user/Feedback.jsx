import React, { useState } from 'react';

// --- Mock API Function ---
// In a real application, this would be imported from your API file.
// This mock simulates a successful API call.
const submitFeedback = async (formData) => {
  console.log("Submitting feedback:", formData);
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  return { success: true, message: "Thank you for your feedback!" };
};


const Feedback = ({ onFeedbackSuccess }) => {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({ feedCat: '', feedComment: '' });
  
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.feedCat || !formData.feedComment) {
        alert('Please fill out all fields.');
        return;
    }
    const response = await submitFeedback(formData);
    if(response.success) {
        onFeedbackSuccess(response.message);
    }
    handleClose();
    setFormData({ feedCat: '', feedComment: '' });
  };

  return (
    <>
      {/* Floating Feedback Button */}
      <button 
        onClick={handleShow}
        className="fixed bottom-5 right-5 z-40 p-0 w-16 h-16 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white text-3xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-transform transform hover:scale-110"
        aria-label="Open feedback form"
      >
        {/* Simple SVG icon for feedback */}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* Modal */}
      {show && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
          onClick={handleClose}
        >
          <div 
            className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4"
            onClick={e => e.stopPropagation()} // Prevent closing when clicking inside the modal
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b bg-blue-600 text-white rounded-t-lg">
              <h3 className="text-xl font-semibold">Feedback Form</h3>
              <button onClick={handleClose} className="text-white text-2xl hover:opacity-75">&times;</button>
            </div>
            
            {/* Modal Body */}
            <form onSubmit={handleSubmit}>
              <div className="p-6 space-y-4">
                <div>
                  <label htmlFor="feedCat" className="block mb-2 text-sm font-medium text-gray-700">Category</label>
                  <select 
                    id="feedCat"
                    name="feedCat" 
                    value={formData.feedCat} 
                    onChange={handleChange} 
                    required
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="" disabled>Select a category</option>
                    <option value="Suggestion">Suggestion</option>
                    <option value="Compliment">Compliment</option>
                    <option value="Complaint">Complaint</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="feedComment" className="block mb-2 text-sm font-medium text-gray-700">Your Comments</label>
                  <textarea 
                    id="feedComment"
                    rows={4} 
                    name="feedComment" 
                    value={formData.feedComment} 
                    onChange={handleChange} 
                    required
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              {/* Modal Footer */}
              <div className="flex justify-end items-center p-4 border-t bg-gray-50 rounded-b-lg space-x-2">
                <button 
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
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
};

export default Feedback;




// apply tailwind css to this code

// import React, { useState } from 'react';

// import { Modal, Button, Form } from 'react-bootstrap';

// import { submitFeedback } from '@/api';

// // import feedbackIcon from './feedback.png'; // Download and place the feedback.png in this folder



// // Add to your App.css or index.css

//   const styles = {

//     position: "fixed",

//     bottom: "20px",

//     right: "20px",

//     backgroundColor: "transparent",

//     border: "none",

//     borderRadius: "50%",

//     cursor: "pointer",

//     zIndex: 1000,

//     width: "90px",

//     height: "90px",

//     padding: 0,

//     boxShadow: "0 4px 8px rgba(0,0,0,0.2)",

//   };





// const Feedback = ({ onFeedbackSuccess }) => {

//   const [show, setShow] = useState(false);

//   const [formData, setFormData] = useState({ feedCat: '', feedComment: '' });

//  

//   const handleShow = () => setShow(true);

//   const handleClose = () => setShow(false);

//  

//   const handleChange = (e) => {

//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   };

//  

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     const response = await submitFeedback(formData);

//     if(response.success) {

//         onFeedbackSuccess(response.message);

//     }

//     handleClose();

//     setFormData({ feedCat: '', feedComment: '' });

//   };



//   return (

//     <>

//       <button className="feedback-icon-btn" onClick={handleShow}>

//         <img

//         style={styles}

//         src={`https://images.unsplash.com/photo-1589182373726-e4f658ab50f0`} alt="Feedback" />

//       </button>



//       <Modal show={show} onHide={handleClose} centered>

//         <Modal.Header closeButton className="bg-primary text-white">

//           <Modal.Title>Feedback Form</Modal.Title>

//         </Modal.Header>

//         <Form onSubmit={handleSubmit}>

//           <Modal.Body>

//             <Form.Group className="mb-3">

//               <Form.Label>Category</Form.Label>

//               <Form.Select name="feedCat" value={formData.feedCat} onChange={handleChange} required>

//                 <option value="">Select a category</option>

//                 <option value="Suggestion">Suggestion</option>

//                 <option value="Compliment">Compliment</option>

//               </Form.Select>

//             </Form.Group>

//             <Form.Group className="mb-3">

//               <Form.Label>Your Comments</Form.Label>

//               <Form.Control as="textarea" rows={4} name="feedComment" value={formData.feedComment} onChange={handleChange} required />

//             </Form.Group>

//           </Modal.Body>

//           <Modal.Footer>

//             <Button variant="secondary" onClick={handleClose}>

//               Cancel

//             </Button>

//             <Button variant="primary" type="submit">

//               Submit

//             </Button>

//           </Modal.Footer>

//         </Form>

//       </Modal>

//     </>

//   );

// };



// export default Feedback;