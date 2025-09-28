import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

export const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["token"]);

  useEffect(() => {
    const token = cookies.token;

    if (!token) {
      console.log("Токен не найден (react-cookie), перенаправление на /login");
      navigate("/login");
    }
  }, [cookies, navigate]);

  return children;
};
