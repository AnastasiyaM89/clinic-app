import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/home-page/home-page";
import { LoginPage } from "./pages/login-page/login-page";
import { AdminPage } from "./pages/admin-page/admin-page";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { CookiesProvider } from "react-cookie";
import "./index.css";

export const App = () => {
  return (
    <CookiesProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </CookiesProvider>
  );
};
