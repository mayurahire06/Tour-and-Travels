import React from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';

const Testimonials = ({ testimonials }) => {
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
      }
    },
  };

  return (
    <section id="testimonials" className="py-5">
      <div className="container">
        <h2 className="pt-5 pb-4 text-center text-4xl font-bold">Traveler Stories</h2>
        <Splide options={options}>
          {testimonials.map((item) => (
            <SplideSlide key={item.feedback_id}>
              <div className="bg-white h-100 p-4 rounded-lg shadow-lg d-flex flex-column">
                <p className="mb-4">"{item.feedbk}"</p>
                <div className="d-flex align-items-center mt-auto">
                  <img src={`https://i.pravatar.cc/150?u=${item.firstname}`}
                       className="rounded-circle me-3" style={{width: '50px', height: '50px'}}
                       alt={`${item.firstname} ${item.lastname}`} />
                  <div>
                    <h4 className="font-bold mb-0">{item.firstname} {item.lastname}</h4>
                    <p className="text-muted mb-0">{item.feedCategory}</p>
                  </div>
                </div>
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  );
};

export default Testimonials;