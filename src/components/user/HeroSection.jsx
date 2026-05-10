import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import "@/index.css";
import { useCategories } from "@/context/CategoriesContext";
import { useNavigate } from "react-router-dom"; // ✅ import navigate hook

const heroSectionStyle = {
  height: "90vh",
  marginTop: "4rem",
  background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
               url("https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920") center/cover`,
};

const HeroSection = () => {
  const [selectedCatId, setSelectedCatId] = useState("");
  const { categories, loading } = useCategories();
  const navigate = useNavigate(); // ✅

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCatId) {
      navigate(`/category/${selectedCatId}`); // ✅ go to category-specific URL
    } else {
      navigate(`/`); // ✅ show all categories
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <section
      className="hero-section text-white flex items-center"
      style={heroSectionStyle}
    >
      <div className="relative z-10 mx-auto text-center rounded-lg p-5 ">
        <h1 className="text-4xl font-bold mb-4">Discover the Soul of India</h1>

        <form onSubmit={handleSubmit} id="searchForm">
          <div className="flex w-full max-w-xl mx-auto">
            <select
              className="flex-1 border border-gray-300 rounded-l-md p-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedCatId}
              onChange={(e) => setSelectedCatId(e.target.value)}
              style={{ backgroundColor: "white" }}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-md text-lg flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faSearch} /> Search
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;
