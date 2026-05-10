import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const ToursContext = createContext();

export const ToursProvider = ({ children }) => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const fetchTours = async (catId) => {
    try {
      setLoading(true); // show spinner immediately
      const res = await axios.get(
        `http://localhost:9090/api/tours${catId ? `?catId=${catId}` : ""}`
      );
      // Add 0.5s delay before updating tours
      setTimeout(() => {
        // console.log("Fetched tours:", res.data);
        setTours(res.data);
        setLoading(false);
      }, 1000); // 500ms delay
    } catch (err) {
      setMsg("Error fetching tours");
      console.error("Tours error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  return (
    <ToursContext.Provider value={{ tours, fetchTours, loading, msg }}>
      {children}
    </ToursContext.Provider>
  );
};

export const useTours = () => useContext(ToursContext);
