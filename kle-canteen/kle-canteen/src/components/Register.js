import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [role, setRole] = useState("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [userRole, setUserRole] = useState("student");
  const [memberId, setMemberId] = useState("");
  const [canteenId, setCanteenId] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      name,
      phone,
      password, // ✅ Common for both roles
    };

    if (role === "user") {
      userData.email = email;
      userData.userRole = userRole;
    } else {
      userData.memberId = memberId;
      userData.canteenId = canteenId;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push({ ...userData, role });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    navigate("/");
  };

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement("h2", null, "Register"),

    React.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginBottom: "20px",
        },
      },
      ["user", "canteen_staff"].map((r) =>
        React.createElement(
          "label",
          {
            key: r,
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              whiteSpace: "nowrap",
            },
          },
          React.createElement("input", {
            type: "radio",
            name: "role",
            value: r,
            checked: role === r,
            onChange: (e) => setRole(e.target.value),
            style: { transform: "scale(1.3)" },
          }),
          r === "user" ? "User" : "Canteen Staff"
        )
      )
    ),

    React.createElement(
      "form",
      { onSubmit: handleSubmit },
      React.createElement("label", null, "Name"),
      React.createElement("input", {
        type: "text",
        value: name,
        onChange: (e) => setName(e.target.value),
        required: true,
      }),

      ...(role === "user"
        ? [
            React.createElement("label", null, "University Email"),
            React.createElement("input", {
              type: "email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              required: true,
            }),
            React.createElement("label", null, "Phone Number"),
            React.createElement("input", {
              type: "text",
              value: phone,
              onChange: (e) => setPhone(e.target.value),
              required: true,
            }),
            React.createElement("label", null, "Password"),
            React.createElement("input", {
              type: "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              required: true,
            }),
            React.createElement("label", null, "User Role"),
            React.createElement(
              "select",
              {
                value: userRole,
                onChange: (e) => setUserRole(e.target.value),
              },
              React.createElement("option", { value: "student" }, "Student"),
              React.createElement("option", { value: "teacher" }, "Teacher")
            ),
          ]
        : [
            React.createElement("label", null, "Member ID"),
            React.createElement("input", {
              type: "text",
              value: memberId,
              onChange: (e) => setMemberId(e.target.value),
              required: true,
            }),
            React.createElement("label", null, "Canteen ID"),
            React.createElement("input", {
              type: "text",
              value: canteenId,
              onChange: (e) => setCanteenId(e.target.value),
              required: true,
            }),
            React.createElement("label", null, "Phone Number"),
            React.createElement("input", {
              type: "text",
              value: phone,
              onChange: (e) => setPhone(e.target.value),
              required: true,
            }),
            React.createElement("label", null, "Password"),
            React.createElement("input", {
              type: "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              required: true,
            }),
          ]),

      React.createElement("button", { type: "submit" }, "Register")
    )
  );
}

export default Register;
