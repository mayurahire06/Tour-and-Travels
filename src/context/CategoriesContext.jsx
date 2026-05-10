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

  // useEffect(() => {
  //   const fetchCategories = async () => {
  //     try {
  //       const { data } = await axios.get("http://localhost:9090/api/categories");
  //       setCategories(data);
  //     } catch (error) {
  //       console.error("Error fetching categories", error);
  //     } finally {
  //       setCatLoading(false);
  //     }
  //   };
  
  //   fetchCategories();
  // }, []);

  return (
    <CategoriesContext.Provider value={{ categories, catLoading }}>
      {children}
    </CategoriesContext.Provider>
  );
};

export const useCategories = () => useContext(CategoriesContext);
