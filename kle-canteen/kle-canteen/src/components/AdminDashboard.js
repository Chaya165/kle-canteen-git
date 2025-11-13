// src/components/AdminDashboard.js
import React from "react";
import { useOrder } from "../context/OrderContext";

function AdminDashboard() {
  const { orders, clearOrders } = useOrder();

  const prices = {
    Idli: 20,
    Dosa: 30,
    "Fried Rice": 50,
    "Curd Rice": 25,
    "Veg Meal": 60,
    "Egg Rice": 55,
    Samosa: 15,
    Momos: 40,
    Pasta: 45,
    Rolls: 35,
    Juices: 20,
  };

  const total = orders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + (prices[i] || 0), 0),
    0
  );

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>
      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Items</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => (
                <tr key={i}>
                  <td>{o.userId}</td>
                  <td>{o.items.join(", ")}</td>
                  <td>{o.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p><strong>Total Revenue: ₹{total}</strong></p>
          <button className="clear-btn" onClick={clearOrders}>Clear All Orders</button>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
