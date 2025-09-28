import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin-page.css";

export const AdminPage = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchApplications = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/applications/protected", {
        method: "GET",
        headers: {},
      });

      if (!response.ok) {
        const errorData = await response.json();

        if (response.status === 401) {
          navigate("/login");
          return;
        } else if (response.status === 403) {
          navigate("/login");
          return;
        } else {
          throw new Error(
            errorData.message || `HTTP error! status: ${response.status}`
          );
        }
      }

      const data = await response.json();
      setApplications(data);
    } catch (err) {
      if (!error) {
        setError("Не удалось загрузить заявки. Попробуйте позже.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  if (isLoading) {
    return <div className="loading-message">Загрузка заявок...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="admin-page-container">
      <h1>Список заявок</h1>
      {applications.length === 0 ? (
        <p className="loading-message">Нет доступных заявок.</p>
      ) : (
        <table className="admin-page-table">
          <thead>
            <tr>
              <th>ФИО</th>
              <th>Номер телефона</th>
              <th>Проблема</th>
              <th>Дата отправки</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>{app.fullName}</td>
                <td>{app.phoneNumber}</td>
                <td>{app.problemDescription}</td>
                <td>{new Date(app.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
