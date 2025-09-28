import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./home-page.css";

export const HomePage = () => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [problemDescription, setProblemDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    let isValid = true;
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "ФИО обязательно для заполнения";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrors({});

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fullName, phoneNumber, problemDescription }),
      });

      if (response.ok) {
        const data = await response.json();
        setSuccessMessage(data.message || "Заявка успешно отправлена!");
        setFullName("");
        setPhoneNumber("");
        setProblemDescription("");
      } else {
        const errorData = await response.json();
        if (response.status === 401) {
          alert("Ваш сеанс истек. Пожалуйста, войдите снова.");
          navigate("/login");
          return;
        } else if (response.status === 403) {
          navigate("/login");
          return;
        } else {
          const errorMessage =
            errorData.message ||
            `Ошибка при отправке заявки. Статус: ${response.status}`;
          setSuccessMessage(errorMessage);
          console.error("Server error submitting application:", errorData);
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSuccessMessage("Произошла ошибка соединения. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h1>Запись к врачу</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">ФИО:</label>
          <input
            type="text"
            id="fullName"
            placeholder="ФИО"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            aria-invalid={!!errors.fullName}
            className={errors.fullName ? "input-error" : ""}
          />
          {errors.fullName && (
            <p className="error-message">{errors.fullName}</p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="phoneNumber">Номер телефона:</label>
          <input
            type="tel"
            id="phoneNumber"
            placeholder="Номер телефона"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="problemDescription">Опишите Вашу проблему:</label>
          <textarea
            id="problemDescription"
            placeholder="Опишите Вашу проблему"
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
          />
        </div>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Отправка..." : "Отправить"}
        </button>
        {successMessage && (
          <p
            className={
              successMessage.startsWith("Ошибка") ||
              successMessage.startsWith("Доступ запрещен") ||
              successMessage.startsWith("Ваш сеанс истек")
                ? "error-message"
                : "success-message"
            }
          >
            {successMessage}
          </p>
        )}
      </form>
    </div>
  );
};
