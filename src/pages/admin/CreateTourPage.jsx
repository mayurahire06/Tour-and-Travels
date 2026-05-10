import { useEffect, useState } from "react";
import axios from "axios";

function CreateTourForm() { //not used i think
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/categories")
      .then((res) => {
        setCategories(res.data);
        console.log("Fetched categories from API:", res.data);
        if (res.data && res.data.length > 0) {
          console.log("First category ID from API:", res.data[0].id);
        }
      })
      .catch((err) => {
        console.error("Error fetching categories:", err);
      });
  }, []);

  console.log("Selected Category ID in state:", selectedCategory);
  
  return (
    // <form>
    <>
      <label htmlFor="category-select">Category:</label>
      <select
        id="category-select" // `id` links with the label's `htmlFor` for accessibility.
        className="text-black"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >

        <option value="">Select Category</option>
        
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id} className="text-black">
            {cat.name}
          </option>
        ))}
      </select>
    {/* </form> */}
      </>
  );
}

export default CreateTourForm;
