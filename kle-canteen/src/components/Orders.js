import React from "react";
import { useOrder } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";

function Orders() {
  const { orders, clearOrders, userId, role } = useOrder();
  const navigate = useNavigate();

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

  const visibleOrders =
    role === "admin"
      ? orders
      : orders.filter((o) => o.userId === userId);

  const sortedOrders = visibleOrders.sort(
    (a, b) => (b.isPrivileged ? 1 : 0) - (a.isPrivileged ? 1 : 0)
  );

  const getOrderTotal = (order) =>
    order.items.reduce(
      (sum, item) => sum + (prices[item.name] || 0) * item.quantity,
      0
    );

  const grandTotal = sortedOrders.reduce(
    (total, order) => total + getOrderTotal(order),
    0
  );

  const handleClear = () => {
    if (window.confirm("Clear all orders?")) clearOrders();
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "40px",
        backgroundColor: "#ffc66c",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h2>{role === "admin" ? "All Orders (Admin)" : "Your Orders"}</h2>

      {sortedOrders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <>
          {sortedOrders.map((order, idx) => (
            <div
              key={idx}
              style={{
                background: "#fff",
                padding: "20px",
                margin: "20px auto",
                maxWidth: "550px",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <p>
                <strong>User ID:</strong> {order.userId}
              </p>
              <p>
                <strong>Time:</strong> {order.timestamp}
              </p>
              <p>
                <strong>Items:</strong>
              </p>

              <ul
                style={{
                  paddingLeft: "0",
                  listStyle: "none",
                  margin: "0",
                }}
              >
                {order.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 10px",
                      borderBottom: "1px solid #eee",
                      fontSize: "16px",
                    }}
                  >
                    <span style={{ flex: 1, textAlign: "left" }}>
                      {item.name} × {item.quantity}
                    </span>
                    <span style={{ flexShrink: 0 }}>
                      ₹{(prices[item.name] || 0) * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <p style={{ fontWeight: "bold", marginTop: "10px" }}>
                Order Total: ₹{getOrderTotal(order)}
              </p>
            </div>
          ))}

          <h3>Grand Total: ₹{grandTotal}</h3>

          <button
            onClick={() => navigate("/payment")}
            style={{
              background: "#28a745",
              color: "#fff",
              padding: "10px 25px",
              border: "none",
              borderRadius: "5px",
              fontSize: "16px",
              marginTop: "15px",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            Proceed to Payment
          </button>

          <button
            onClick={handleClear}
            style={{
              background: "#007bff",
              color: "#fff",
              padding: "10px 25px",
              border: "none",
              borderRadius: "5px",
              fontSize: "16px",
              marginTop: "15px",
              cursor: "pointer",
            }}
          >
            Clear Orders
          </button>
        </>
      )}
    </div>
  );
}

export default Orders;
