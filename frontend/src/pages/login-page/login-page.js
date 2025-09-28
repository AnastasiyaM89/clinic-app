import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login-page.css";

export const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        navigate("/admin");
      } else {
        setErrorMessage(data.message || data.error || "Ошибка при входе.");
      }
    } catch (error) {
      setErrorMessage(
        "Ошибка соединения с сервером. Пожалуйста, попробуйте позже."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1>Вход для операторов</h1>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Логин:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
        </div>
        <div className="form-group">
          <label>Пароль:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Вход..." : "Войти"}
        </button>
      </form>
    </div>
  );
};
