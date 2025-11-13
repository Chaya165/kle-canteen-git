import React from "react";

function Payment() {
  return (
    <div
      style={{
        backgroundColor: "#ffc66c", // light orange
        minHeight: "100vh",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "20px", color: "#333" }}>Payment Page</h2>

      <div
        style={{
          backgroundColor: "#fff",
          maxWidth: "500px",
          margin: "0 auto",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Choose your payment method:
        </p>

        <button style={btnStyle}>Pay with UPI</button>
        <button style={btnStyle}>Pay with Card</button>
        <button style={btnStyle}>Cash on Delivery</button>

        <p
          style={{
            marginTop: "30px",
            fontSize: "14px",
            color: "#555",
          }}
        >
          This is a demo payment page. Integration pending.
        </p>
      </div>
    </div>
  );
}

const btnStyle = {
  display: "block",
  width: "100%",
  margin: "10px 0",
  padding: "12px",
  backgroundColor: "#ff7043",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};

export default Payment;
