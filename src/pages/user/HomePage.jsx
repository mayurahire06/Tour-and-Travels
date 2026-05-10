import React, { useEffect, useRef, useState } from "react";
import HeroSection from "@/components/user/HeroSection";
import FeaturedPackages from "@/components/user/FeaturedPackages";
import { useTours } from "@/context/ToursContext";
import { useParams } from "react-router-dom";
import Destinations from "@/components/user/Destinations";
import Testimonials from "@/components/user/Testimonials";
import { fetchTestimonials } from "@/api";
import WhyChooseUs from "@/components/user/WhyChooseUs";
import Feedback from "../../components/user/Feedback";
import Navbar from "@/components/user/Navbar";

const HomePage = () => {
  const { catId } = useParams();
  const { tours, fetchTours, loading } = useTours();
  const packagesSectionRef = useRef(null);
  const [testimonials, setTestimonials] = useState([]);

  const [hasMounted, setHasMounted] = useState(false);
  const prevCatId = useRef(catId);

  useEffect(() => {
    fetchTestimonials()
      .then((data) => setTestimonials(data))
      .catch((err) => console.error("Error fetching testimonials:", err));
  }, []);

  useEffect(() => {
    fetchTours(catId);
  }, [catId]);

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

  const destinations = Array.from(
    new Map(
      tours.map((tour) => [
        tour.destination.toLowerCase(),
        { t_id: tour.id, dest: tour.destination },
      ])
    ).values()
  );

  return (
    <div className="bg-gray-100">
      <Navbar />
      <HeroSection />
      <FeaturedPackages
        tours={tours}
        loading={loading}
        ref={packagesSectionRef}
      />
      <Destinations destinations={destinations} />
      <WhyChooseUs />
      <Testimonials testimonials={testimonials} />
      <Feedback />
    </div>
  );
};

export default HomePage;
