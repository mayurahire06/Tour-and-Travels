import React, { useState, useEffect } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import axios from 'axios';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const options = {
    type: 'loop',
    perPage: 3,
    perMove: 1,
    gap: '1rem',
    pagination: false,
    breakpoints: {
      768: {
        perPage: 1,
      },
      1024: {
        perPage: 2,
      },
    },
  };

  const fetchTestimonials = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:9090/api/feedbacks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      // console.log('Fetched testimonials:', response.data);
      setTestimonials(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      setError('Failed to load testimonials. Please try again later.');
      setTestimonials([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
    const handleFeedbackSubmitted = () => fetchTestimonials();
    window.addEventListener('feedbackSubmitted', handleFeedbackSubmitted);
    return () => window.removeEventListener('feedbackSubmitted', handleFeedbackSubmitted);
  }, []);

  if (loading) {
    return (
      <section id="testimonials" className="py-5">
        <div className="container mx-auto">
          <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
          <p className="text-center text-gray-600">Loading...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="testimonials" className="py-5">
        <div className="container mx-auto">
          <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
          <p className="text-center text-red-600">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="py-5">
      <div className="container mx-auto">
        <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
        {testimonials.length === 0 ? (
          <p className="text-center text-gray-600">No testimonials available yet.</p>
        ) : (
          <Splide options={options} aria-label="Testimonials Carousel">
            {testimonials.map((item) => (
              <SplideSlide key={item.id}>
                <div className="bg-white h-full p-4 rounded-lg shadow-lg flex flex-col">
                  <p className="mb-4">&quot;{item.feedComment}&quot;</p>
                  <div className="flex items-center mt-auto">
                    <img
                      src={`https://i.pravatar.cc/150?u=${item.id}`}
                      className="rounded-full mr-3 w-12 h-12"
                      alt={`${item.firstName} ${item.lastName}'s avatar`}
                    />
                    <div>
                      <h4 className="font-bold">{item.firstName} {item.lastName}</h4>
                      <p className="text-gray-600">{item.feedCat}</p>
                    </div>
                  </div>
                </div>
              </SplideSlide>
            ))}
          </Splide>
        )}
      </div>
    </section>
  );
};

export default Testimonials;

//working
// import React, { useState, useEffect } from 'react';
// import { Splide, SplideSlide } from '@splidejs/react-splide';
// import '@splidejs/react-splide/css';
// import axios from 'axios';

// const Testimonials = () => {
//   const [testimonials, setTestimonials] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   const options = {
//     type: 'loop',
//     perPage: 3,
//     perMove: 1,
//     gap: '1rem',
//     pagination: false,
//     breakpoints: {
//       768: {
//         perPage: 1,
//       },
//       1024: {
//         perPage: 2,
//       },
//     },
//   };

//   const fetchTestimonials = async () => {
//     try {
//       const token = localStorage.getItem('token'); // Get JWT token
//       const response = await axios.get('http://localhost:9090/api/feedbacks', {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       // console.log('Fetched testimonials:', response.data);
//       setTestimonials(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching testimonials:', error);
//       setError('Failed to load testimonials. Please try again later.');
//       setTestimonials([]);
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTestimonials();

//     // Listen for feedback submission to refresh testimonials
//     const handleFeedbackSubmitted = () => fetchTestimonials();
//     window.addEventListener('feedbackSubmitted', handleFeedbackSubmitted);
//     return () => window.removeEventListener('feedbackSubmitted', handleFeedbackSubmitted);
//   }, []);

//   if (loading) {
//     return (
//       <section id="testimonials" className="py-5">
//         <div className="container mx-auto">
//           <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
//           <p className="text-center text-gray-600">Loading...</p>
//         </div>
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section id="testimonials" className="py-5">
//         <div className="container mx-auto">
//           <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
//           <p className="text-center text-red-600">{error}</p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="testimonials" className="py-5">
//       <div className="container mx-auto">
//         <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
//         {testimonials.length === 0 ? (
//           <p className="text-center text-gray-600">No testimonials available yet.</p>
//         ) : (
//           <Splide options={options} aria-label="Testimonials Carousel">
//             {testimonials.map((item) => (
//               <SplideSlide key={item.id}>
//                 <div className="bg-white h-full p-4 rounded-lg shadow-lg flex flex-col">
//                   <p className="mb-4">&quot;{item.feedComment}&quot;</p>
//                   <div className="flex items-center mt-auto">
//                     <img
//                       src={`https://i.pravatar.cc/150?u=${item.id}`}
//                       className="rounded-full mr-3 w-12 h-12"
//                       alt={`${item.firstName} ${item.lastName}'s avatar`}
//                     />
//                     <div>
//                       <h4 className="font-bold">{item.firstName} {item.lastName}</h4>
//                       <p className="text-gray-600">{item.feedCat}</p>
//                     </div>
//                   </div>
//                 </div>
//               </SplideSlide>
//             ))}
//           </Splide>
//         )}
//       </div>
//     </section>
//   );
// };

// export default Testimonials;