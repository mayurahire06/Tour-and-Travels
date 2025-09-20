import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CategoriesContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error fetching categories", err))
      .finally(() => setCatLoading(false));
  }, []);

  return (
    <CategoriesContext.Provider value={{ categories, catLoading }}>
      {children}
    </CategoriesContext.Provider>
  );
};

export const useCategories = () => useContext(CategoriesContext);
