import React, { useEffect, useRef, useState } from "react";
import HeroSection from "@/components/user/HeroSection";
import FeaturedPackages from "@/components/user/FeaturedPackages";
import { useTours } from "@/context/ToursContext";
import { useParams } from "react-router-dom";
import Footer from "@/components/user/Footer";
import Destinations from "@/components/user/Destinations";
import Testimonials from "@/components/user/Testimonials"; // Create this component
import { fetchTestimonials } from "@/api";
import WhyChooseUs from "@/components/user/WhyChooseUs";
import Feedback from "../../components/user/Feedback";

const HomePage = () => {
  const { catId } = useParams();
  const { tours, fetchTours, loading } = useTours();
  const packagesSectionRef = useRef(null);
  const [testimonials, setTestimonials] = useState([]);

  const [hasMounted, setHasMounted] = useState(false);
  const prevCatId = useRef(catId);

  // Fetch testimonials only once when component mounts
  useEffect(() => {
    fetchTestimonials()
      .then((data) => setTestimonials(data))
      .catch((err) => console.error("Error fetching testimonials:", err));
  }, []);

  // Fetch tours when category changes
  useEffect(() => {
    fetchTours(catId);
  }, [catId]);

  // Scroll only when user changes category (not initial load)
  useEffect(() => {
    if (!hasMounted) {
      setHasMounted(true);
      prevCatId.current = catId;
      return;
    }

    if (!loading && packagesSectionRef.current && prevCatId.current !== catId) {
      packagesSectionRef.current.scrollIntoView({ behavior: "smooth" });
      prevCatId.current = catId;
    }
  }, [loading, tours, catId]);

  // Extract unique destinations
  const destinations = Array.from(
    new Map(
      tours.map((tour) => [
        tour.destination.toLowerCase(),
        { t_id: tour.id, dest: tour.destination }, //check it here (t_id: tour.id) 
      ])
    ).values()
  );

  return (
    <>
      <HeroSection />
      <FeaturedPackages tours={tours} loading={loading} ref={packagesSectionRef} />
      <Destinations destinations={destinations} />
      <WhyChooseUs />
      {/* <Testimonials testimonials={testimonials} /> ✅ render component */}
      <Testimonials />
      <Feedback />
      <Footer />
    </>
  );
};

export default HomePage;




//////////////////////////
// import React, { useState, useEffect, useRef } from "react";

// import {
//   fetchCategories,
//   fetchTours,
//   fetchDestinations,
//   fetchTestimonials,
// } from "@/api";

// import HeroSection from "@/components/user/HeroSection";
// import FeaturedPackages from "@/components/user/FeaturedPackages";
// import { useTours } from "@/context/ToursContext";
// import Destinations from "@/components/user/Destinations";
// import Testimonials from "@/components/user/Testimonials";
// import WhyChooseUs from "@/components/user/WhyChooseUs";
// import Feedback from "@/components/user/Feedback";
// import Footer from "@/components/user/Footer";

// import { ToastContainer, toast } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';
// import { Bounce } from 'react-toastify';

// const HomePage = () => {
// const [categories, setCategories] = useState([]);
// const [tours, setTours] = useState([]);
// const [destinations, setDestinations] = useState([]);
// const [testimonials, setTestimonials] = useState([]);

// const [loading, setLoading] = useState(true);
// const [selectedCategory, setSelectedCategory] = useState("");
// const [feedbackToast, setFeedbackToast] = useState({
//   show: false,
//   message: "",
// });

// useEffect(() => {
//     fetchTours(catId);
//   }, [catId]);

//   const { tours, fetchTours, loading } = useTours();

//   if (loading) return <p>Loading...</p>;

// const packagesSectionRef = useRef(null);

// Fetch initial data on component mount
// useEffect(() => {
//   const loadData = async () => {
//     // setLoading(true);
//     try {
//       const [catData, tourData, destData, testimonialData] =
//         await Promise.all([
//           fetchCategories(),
//           fetchTours(),
//           fetchDestinations(),
//           fetchTestimonials(),
//         ]);
//       // setCategories(catData);
//       // setTours(tourData);
//       setDestinations(destData);
//       setTestimonials(testimonialData);
//     } catch (error) {
//       console.error("Failed to load data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   loadData();
// }, []);

// const handleSearch = async (categoryId) => {
//   setLoading(true);
//   // setSelectedCategory(categoryId);
//   const filteredTours = await fetchTours(categoryId);
//   setTours(filteredTours);
//   setLoading(false);
//   // Scroll to the packages section after search
//   packagesSectionRef.current?.scrollIntoView({ behavior: "smooth" });
// };

// const handleFeedbackSuccess = (message) => {
//   setFeedbackToast({ show: true, message });
// };

// const notify = () => {
//   // If all validations pass
//   toast.success('Registration Successful!', {
//     position: "top-center",
//     autoClose: 5000,
//     hideProgressBar: false,
//     closeOnClick: true,
//     pauseOnHover: true,
//     draggable: true,
//     progress: undefined,
//     theme: "light",
//     transition: Bounce,
//   });
// };

//   return (
//     <>

//       {/* <HeroSection categories={categories} onSearch={handleSearch} /> */}
//       <HeroSection />
//       <FeaturedPackages
//         tours={tours}
//         loading={loading}
//         // ref={packagesSectionRef}
//         />
//         {/* <FeaturedPackages /> */}
//       {/* <Destinations destinations={destinations} /> */}
//       {/* <WhyChooseUs /> */}
//       {/* <Testimonials testimonials={testimonials} /> */}
//       {/* <Feedback onFeedbackSuccess={handleFeedbackSuccess} onClick={notify} /> */}
//       {/* <Footer /> */}
//         {/* <button onClick={notify}>Notify!</button> */}
//       {/* <ToastContainer /> */}
//     </>
//   );
// };

// export default HomePage;
