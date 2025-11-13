import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOrder } from "../context/OrderContext";

function Login() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { setUserId } = useOrder();

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Admin login
    if (id === "admin" && password === "admin123") {
      setUserId("admin");
      navigate("/admin");
      return;
    }

    // Canteen staff login using memberId and password
    const staff = users.find(
      (u) =>
        u.role === "canteen_staff" &&
        u.memberId === id &&
        u.password === password
    );

    if (staff) {
      setUserId(staff.memberId);
      navigate("/staff");
      return;
    }

    // Normal user login using university email
    const user = users.find(
      (u) =>
        u.role === "user" &&
        u.email === id &&
        u.password === password
    );

    if (user) {
      setUserId(user.email);
      navigate("/home");
      return;
    }

    alert("Invalid credentials");
  };

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement("h2", null, "Login"),
    React.createElement(
      "form",
      { onSubmit: handleSubmit },
      React.createElement("input", {
        type: "text",
        placeholder: "Member ID or Email",
        value: id,
        onChange: (e) => setId(e.target.value),
        required: true,
      }),
      React.createElement("input", {
        type: "password",
        placeholder: "Password",
        value: password,
        onChange: (e) => setPassword(e.target.value),
        required: true,
      }),
      React.createElement("button", { type: "submit" }, "Login")
    ),
    React.createElement(
      "p",
      { style: { textAlign: "center", marginTop: "15px" } },
      "Don’t have an account? ",
      React.createElement(
        "span",
        {
          style: { color: "#007bff", cursor: "pointer" },
          onClick: () => navigate("/register"),
        },
        "Register here"
      )
    )
  );
}

export default Login;
