// src/routes/ProtectedRoute.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const userCity = localStorage.getItem("userCity");
    if (!userCity) {
      navigate("/location");
    }
  }, [navigate]);

  return children;
};

export default ProtectedRoute;
