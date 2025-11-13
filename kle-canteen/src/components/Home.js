// src/components/Home.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useOrder } from "../context/OrderContext";

function Home() {
  const { role, setRole, setUserId } = useOrder();
  const navigate = useNavigate();

  const handleLogout = () => {
    setRole("");
    setUserId("");
    navigate("/");
  };

  return (
    <div className="home-container">
      <h1>Welcome to KLE Smart Canteen</h1>

      <div className="home-buttons">
        <Link to="/menu">
          <button>Menu</button>
        </Link>
        <Link to="/orders">
          <button>Orders</button>
        </Link>
        {role === "staff" && (
          <Link to="/staff-dashboard">
            <button>Staff Dashboard</button>
          </Link>
        )}
      </div>

      <div className="logout-section">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Home;