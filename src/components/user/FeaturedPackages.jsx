import React, { forwardRef } from "react";
import { Link } from "react-router-dom";

// A simple spinner component created with Tailwind CSS
const Spinner = () => (
  <div className="text-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
    <p className="mt-2 text-gray-600">Loading Packages...</p>
  </div>
);

// The PackageCard component refactored with Tailwind CSS
const PackageCard = ({ tour }) => (
  <div className="w-full md:w-1/2 lg:w-1/3 p-4">
    <div className="bg-white rounded-lg shadow-md overflow-hidden h-full transform transition-transform duration-300 ease-in-out hover:-translate-y-1.5 cursor-pointer">
      <img
        className="w-full h-56 object-cover"
        src={
          tour.images?.length > 0
            ? `http://localhost:9090${tour.images[1].filePath}`
            : "/fallback.jpg" // fallback if no image
        }
        alt={tour.title}
      />
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{tour.title}</h3>
        <div className="flex justify-between items-center mt-4">
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {tour.duration} Days
          </span>
          <p className="text-green-600 text-sm font-medium">
            Starts {tour.startDate}
          </p>
          <Link
            to={`/tours/${tour.id}`}
            className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-200 text-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  </div>
);

// The main FeaturedPackages component refactored with Tailwind CSS
const FeaturedPackages = forwardRef(({ tours, loading }, ref) => {
  return (
    <section id="packages" className="py-16 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="pb-8 text-center text-4xl font-bold text-gray-800">
          Featured Experiences
        </h2>
        <div className="flex flex-wrap -m-4">
          {loading ? (
            <div className="w-full">
              <Spinner /> {/* ✅ This shows while fetching */}
            </div>
          ) : tours.length > 0 ? (
            tours.map((tour) => <PackageCard key={tour.id} tour={tour} />)
          ) : (
            <div className="w-full px-4">
              <div
                role="alert"
                className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg text-center"
              >
                <p>No packages found in the selected category.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

export default FeaturedPackages;
