import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaEuroSign, FaUsers, FaPlane } from "react-icons/fa";
import { TbTallymarks } from "react-icons/tb";
import { useCategories } from "@/context/CategoriesContext";

const initialFormState = {
  title: "",
  description: "",
  price: "",
  tdPrice: "",
  startDate: "",
  endDate: "",
  duration: "",
  capacity: "",
  source : "",
  destination: "",
  transportation: "",
  itinerary: "",
  categoryId: "",
  images: [], // now an array
};

const AddTour = () => {
  const [form, setForm] = useState(initialFormState);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const formRef = useRef(null);
  // const [categories, setCategories] = useState([]);

  // useEffect(() => {
  //   axios
  //     .get("http://localhost:9090/api/categories")
  //     .then((res) => setCategories(res.data))
  //     .catch((err) => console.error("Error fetching categories:", err));
  // }, []);

  // calculate duration
  useEffect(() => {
    if (form.startDate && form.endDate) {
      const start = new Date(form.startDate);
      const end = new Date(form.endDate);
      if (end >= start) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        setForm((prev) => ({ ...prev, duration: diffDays }));
      } else {
        setForm((prev) => ({ ...prev, duration: "" }));
      }
    }
  }, [form.startDate, form.endDate]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      // save multiple files as array
      setForm({ ...form, images: Array.from(files) });
    } else if (name === "categoryId") {
      setForm({ ...form, categoryId: value === "" ? "" : parseInt(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setError("");
    // setSuccess(false);
    if (formRef.current) formRef.current.reset();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // validations
    if (new Date(form.startDate) > new Date(form.endDate)) {
      setError("End date must be after the start date.");
      return;
    }
    if (new Date(form.startDate) < new Date().setHours(0, 0, 0, 0)) {
      setError("Start date cannot be in the past.");
      return;
    }
    if (form.tdPrice && parseFloat(form.tdPrice) > parseFloat(form.price)) {
      setError("Twin/Double price cannot be greater than the regular price.");
      return;
    }
    if (!form.categoryId) {
      setError("Please select a category.");
      return;
    }
    if (!form.images.length) {
      setError("Please upload at least one image.");
      return;
    }

    try {
      const tourRequest = {
        title: form.title,
        description: form.description,
        price: form.price,
        tdPrice: form.tdPrice,
        startDate: form.startDate,
        endDate: form.endDate,
        duration: form.duration,
        capacity: form.capacity,
        source: form.source,
        destination: form.destination,
        transportation: form.transportation,
        itinerary: form.itinerary,
        categoryId: form.categoryId,
      };

      const formData = new FormData();
      formData.append("tourRequest", JSON.stringify(tourRequest));

      form.images.forEach((file) => formData.append("images", file));

      const response = await axios.post(
        "http://localhost:9090/api/tours",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // ✅ Display message from backend
      setSuccess(response.data.message);
      handleReset();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add tour.");
    }
  };

  const { categories, catLoading } = useCategories();

  if(catLoading) return <p>Loading....</p>

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-4xl w-full">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Add a New Tour
        </h2>
        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-lg mb-6">
            <span className="font-semibold">Error:</span> {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-lg mb-6">
            {success}
          </div>
        )}
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="Tour Title *"
                  className="w-full border-b-2 border-gray-300 focus:border-blue-500 rounded-md px-4 py-2 text-lg text-gray-800 focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="category-select"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Category *
                </label>
                <select
                  id="category-select"
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
      {/* <div className="mb-4">
        <select
          value={catId || ""} // ✅ keep the selected value persistent
          onChange={(e) => {
            const catId = e.target.value;
            if (catId) {
              navigate(`/admin/tours/category/${catId}`);
            } else {
              navigate("/admin/tours");
            }
          }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div> */}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                ></textarea>
              </div>

              <div className="relative">
                <input
                  type="text"
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                  required
                  placeholder="Source *"
                  className="w-full border-b-2 border-gray-300 focus:border-blue-500 rounded-md px-4 py-2 text-lg text-gray-800 focus:outline-none transition-colors duration-200"
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  required
                  placeholder="Destination *"
                  className="w-full border-b-2 border-gray-300 focus:border-blue-500 rounded-md px-4 py-2 text-lg text-gray-800 focus:outline-none transition-colors duration-200"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (Days)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="duration"
                      value={form.duration}
                      readOnly
                      className="w-full border border-gray-300 rounded-md px-4 py-2 bg-gray-100 text-gray-800 cursor-not-allowed"
                    />
                    <TbTallymarks className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Capacity *
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="capacity"
                      value={form.capacity}
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                    />
                    <FaUsers className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price *
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                    />
                    <FaEuroSign className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {/* Twin/Double Price */}
                    Discount Price
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="tdPrice"
                      value={form.tdPrice}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                    />
                    <FaEuroSign className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transportation *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="transportation"
                    value={form.transportation}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Flight, Bus, Train"
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                  />
                  <FaPlane className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Itinerary *
                </label>
                <textarea
                  name="itinerary"
                  value={form.itinerary}
                  onChange={handleChange}
                  rows="4"
                  required
                  placeholder="Enter a daily plan or link to a detailed itinerary"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Image *
                </label>
                <input
                  type="file"
                  name="images"
                  onChange={handleChange}
                  accept="image/*"
                  required
                  multiple
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-8">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-full hover:bg-gray-400 transition-colors duration-200 shadow-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-200 shadow-md"
            >
              Add Tour
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTour;

//It's working fine but not using nested route so commented the below code
// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { FaEuroSign, FaUsers, FaPlane } from "react-icons/fa";
// import { TbTallymarks } from "react-icons/tb";

// const initialFormState = {
//   title: "",
//   description: "",
//   price: "",
//   tdPrice: "",
//   startDate: "",
//   endDate: "",
//   duration: "",
//   capacity: "",
//   destination: "",
//   transportation: "",
//   itinerary: "",
//   categoryId: "",
//   images: [], // now an array
// };

// const AddTour = () => {
//   const [form, setForm] = useState(initialFormState);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);
//   const formRef = useRef(null);
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:9090/api/categories")
//       .then((res) => setCategories(res.data))
//       .catch((err) => console.error("Error fetching categories:", err));
//   }, []);

//   // calculate duration
//   useEffect(() => {
//     if (form.startDate && form.endDate) {
//       const start = new Date(form.startDate);
//       const end = new Date(form.endDate);
//       if (end >= start) {
//         const diffTime = Math.abs(end - start);
//         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
//         setForm((prev) => ({ ...prev, duration: diffDays }));
//       } else {
//         setForm((prev) => ({ ...prev, duration: "" }));
//       }
//     }
//   }, [form.startDate, form.endDate]);

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "images") {
//       // save multiple files as array
//       setForm({ ...form, images: Array.from(files) });
//     } else if (name === "categoryId") {
//       setForm({ ...form, categoryId: value === "" ? "" : parseInt(value) });
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   const handleReset = () => {
//     setForm(initialFormState);
//     setError("");
//     setSuccess(false);
//     if (formRef.current) formRef.current.reset();
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess(false);

//     // validations
//     if (new Date(form.startDate) > new Date(form.endDate)) {
//       setError("End date must be after the start date.");
//       return;
//     }
//     if (new Date(form.startDate) < new Date().setHours(0, 0, 0, 0)) {
//       setError("Start date cannot be in the past.");
//       return;
//     }
//     if (form.tdPrice && parseFloat(form.tdPrice) > parseFloat(form.price)) {
//       setError("Twin/Double price cannot be greater than the regular price.");
//       return;
//     }
//     if (!form.categoryId) {
//       setError("Please select a category.");
//       return;
//     }
//     if (!form.images.length) {
//       setError("Please upload at least one image.");
//       return;
//     }

//     try {
//       const tourRequest = {
//         title: form.title,
//         description: form.description,
//         price: form.price,
//         tdPrice: form.tdPrice,
//         startDate: form.startDate,
//         endDate: form.endDate,
//         duration: form.duration,
//         capacity: form.capacity,
//         destination: form.destination,
//         transportation: form.transportation,
//         itinerary: form.itinerary,
//         categoryId: form.categoryId,
//       };

//       const formData = new FormData();
//       formData.append("tourRequest", JSON.stringify(tourRequest));

//       form.images.forEach((file) => formData.append("images", file));

//       const response = await axios.post(
//         "http://localhost:9090/api/tours",
//         formData
//       );

//       if (response.status === 201 || response.status === 200) {
//         setSuccess(true);
//         handleReset();
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to add tour.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
//       <div className="bg-white rounded-xl shadow-2xl p-8 max-w-4xl w-full">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
//           Add a New Tour
//         </h2>
//         {error && (
//           <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-lg mb-6">
//             <span className="font-semibold">Error:</span> {error}
//           </div>
//         )}
//         {success && (
//           <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-lg mb-6">
//             Tour added successfully!
//           </div>
//         )}
//         <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
//           {/* Your form inputs */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Left Column */}
//             <div className="space-y-6">
//               <input
//                 type="text"
//                 name="title"
//                 value={form.title}
//                 onChange={handleChange}
//                 placeholder="Tour Title *"
//                 required
//                 className="w-full border-b-2 border-gray-300 focus:border-blue-500 rounded-md px-4 py-2 text-lg text-gray-800 focus:outline-none transition-colors duration-200"
//               />
//               <select
//                 name="categoryId"
//                 value={form.categoryId}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               >
//                 <option value="" disabled>
//                   Select a category
//                 </option>
//                 {categories.map((cat) => (
//                   <option key={cat.id} value={cat.id}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//               <textarea
//                 name="description"
//                 value={form.description}
//                 onChange={handleChange}
//                 rows="4"
//                 placeholder="Description *"
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="text"
//                 name="destination"
//                 value={form.destination}
//                 onChange={handleChange}
//                 placeholder="Destination *"
//                 required
//                 className="w-full border-b-2 border-gray-300 focus:border-blue-500 rounded-md px-4 py-2 text-lg text-gray-800 focus:outline-none transition-colors duration-200"
//               />
//             </div>

//             {/* Right Column */}
//             <div className="space-y-6">
//               <input
//                 type="date"
//                 name="startDate"
//                 value={form.startDate}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="date"
//                 name="endDate"
//                 value={form.endDate}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="number"
//                 name="capacity"
//                 value={form.capacity}
//                 onChange={handleChange}
//                 placeholder="Capacity *"
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="number"
//                 name="price"
//                 value={form.price}
//                 onChange={handleChange}
//                 placeholder="Price *"
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="number"
//                 name="tdPrice"
//                 value={form.tdPrice}
//                 onChange={handleChange}
//                 placeholder="Twin/Double Price"
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="text"
//                 name="transportation"
//                 value={form.transportation}
//                 onChange={handleChange}
//                 placeholder="Transportation *"
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <textarea
//                 name="itinerary"
//                 value={form.itinerary}
//                 onChange={handleChange}
//                 rows="4"
//                 placeholder="Itinerary *"
//                 required
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//               <input
//                 type="file"
//                 name="images"
//                 onChange={handleChange}
//                 accept="image/*"
//                 required
//                 multiple
//                 className="w-full border border-gray-300 rounded-md px-4 py-2"
//               />
//             </div>
//           </div>

//           <div className="flex justify-end space-x-4 pt-8">
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-full"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full"
//             >
//               Add Tour
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddTour;
