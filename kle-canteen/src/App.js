import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Home from "./components/Home";
import Menu from "./components/Menu";
import Orders from "./components/Orders";
import StaffDashboard from "./components/StaffDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Register from "./components/Register";
import Payment from "./components/Payment";
import LandingHome from "./components/LandingHome"; // <-- added

import "./App.css";

function App() {
  return React.createElement(
    Routes,
    null,
    React.createElement(Route, { path: "/", element: React.createElement(LandingHome) }), // <-- changed
    React.createElement(Route, { path: "/login", element: React.createElement(Login) }),   // <-- changed
    React.createElement(Route, { path: "/home", element: React.createElement(Home) }),
    React.createElement(Route, { path: "/register", element: React.createElement(Register) }),
    React.createElement(Route, { path: "/menu", element: React.createElement(Menu) }),
    React.createElement(Route, { path: "/orders", element: React.createElement(Orders) }),
    React.createElement(Route, { path: "/staff", element: React.createElement(StaffDashboard) }),
    React.createElement(Route, { path: "/admin", element: React.createElement(AdminDashboard) }),
    React.createElement(Route, { path: "/payment", element: React.createElement(Payment) })
  );
}

export default App;
