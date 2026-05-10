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
      // console.error('Error fetching testimonials:', error);
      setError('Failed to load testimonials. Please try again later.');
      setTestimonials([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
    const handleFeedbackSubmitted = () => fetchTestimonials();
    window.addEventListener('feedbackSubmitted', handleFeedbackSubmitted);
    return () => window.removeEventListener('feedbackSubmitted', handleFeedbackSubmitted); // Cleanup listener on unmount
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
  <section id="testimonials" className="py-12 bg-gradient-to-b from-gray-50 to-white">
    <div className="container mx-auto px-4">

      {/* Heading */}
      <h2 className="pt-5 pb-8 text-center text-4xl font-extrabold text-gray-800 tracking-tight">
        Traveler Stories
      </h2>

      {testimonials.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No testimonials available yet.
        </p>
      ) : (
        <Splide options={options} aria-label="Testimonials Carousel">
          {testimonials.map((item) => (
            <SplideSlide key={item.id}>
              
              <div className="group bg-white/80 backdrop-blur-md border border-gray-200 
                              h-full p-6 rounded-2xl shadow-md 
                              hover:shadow-2xl hover:-translate-y-2 
                              transition-all duration-300 flex flex-col relative overflow-hidden">

                {/* Decorative Gradient */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
                                bg-gradient-to-br from-indigo-100 to-purple-100 
                                transition duration-300"></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">

                  {/* Quote */}
                  <p className="mb-5 text-gray-700 italic leading-relaxed">
                    “{item.feedComment}”
                  </p>

                  {/* ⭐ Rating (optional if you add later) */}
                  {/* <div className="flex mb-4 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div> */}

                  {/* User Info */}
                  <div className="flex items-center mt-auto">
                    <img
                      src={`https://i.pravatar.cc/150?u=${item.id}`}
                      className="rounded-full mr-4 w-14 h-14 border-2 border-white shadow-md"
                      alt={`${item.firstName} ${item.lastName}`}
                    />

                    <div>
                      <h4 className="font-semibold text-lg text-gray-800">
                        {item.firstName} {item.lastName}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {item.feedCat}
                      </p>
                    </div>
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

  // return (
  //   <section id="testimonials" className="py-5">
  //     <div className="container mx-auto">
  //       <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
  //       {testimonials.length === 0 ? (
  //         <p className="text-center text-gray-600">No testimonials available yet.</p>
  //       ) : (
  //         <Splide options={options} aria-label="Testimonials Carousel">
  //           {testimonials.map((item) => (
  //             <SplideSlide key={item.id}>
  //               <div className="bg-white h-full p-4 rounded-lg shadow-lg flex flex-col">
  //                 <p className="mb-4">&quot;{item.feedComment}&quot;</p>
  //                 <div className="flex items-center mt-auto">
  //                   <img
  //                     src={`https://i.pravatar.cc/150?u=${item.id}`}
  //                     className="rounded-full mr-3 w-12 h-12"
  //                     alt={`${item.firstName} ${item.lastName}'s avatar`}
  //                   />
  //                   <div>
  //                     <h4 className="font-bold">{item.firstName} {item.lastName}</h4>
  //                     <p className="text-gray-600">{item.feedCat}</p>
  //                   </div>
  //                 </div>
  //               </div>
  //             </SplideSlide>
  //           ))}
  //         </Splide>
  //       )}
  //     </div>
  //   </section>
  // );
};

export default Testimonials;
