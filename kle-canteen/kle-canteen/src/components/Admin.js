import React from "react";
import { useOrder } from "../context/OrderContext";

function Admin() {
  const { orders } = useOrder();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Admin Dashboard</h2>
      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <table style={{ margin: "auto", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={cell}>User ID</th>
              <th style={cell}>Items</th>
              <th style={cell}>Time</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={i}>
                <td style={cell}>{o.userId}</td>
                <td style={cell}>{o.items.join(", ")}</td>
                <td style={cell}>{o.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const cell = {
  border: "1px solid #ccc",
  padding: "8px",
};

export default Admin;
