import React, { useState, useEffect } from "react";
import { useOrder } from "../context/OrderContext";

function StaffDashboard() {
  const { menus, updateMenu, orders, setOrders } = useOrder();

  const [selectedCanteen, setSelectedCanteen] = useState("A");
  const [menuItems, setMenuItems] = useState([]);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [showOrders, setShowOrders] = useState(false); // state to toggle orders visibility

  const foodImages = {
    "Idli": "https://images.pexels.com/photos/4331489/pexels-photo-4331489.jpeg",
    "Dosa": "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
    "Fried Rice": "https://tse4.mm.bing.net/th?id=OIP.5Dp2V4pUl2iY6Nr3RNutrAHaHa&pid=Api",
    "Curd Rice": "https://images.pexels.com/photos/12838890/pexels-photo-12838890.jpeg",
    "Veg Meal": "https://images.pexels.com/photos/12610065/pexels-photo-12610065.jpeg",
    "Egg Rice": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/egg-fried-rice-recipe.jpg",
    "Samosa": "https://images.pexels.com/photos/14477873/pexels-photo-14477873.jpeg",
    "Momos": "https://images.pexels.com/photos/16145594/pexels-photo-16145594.jpeg",
    "Pasta": "https://www.jessicagavin.com/wp-content/uploads/2019/02/one-pot-pasta-10-1200.jpg",
    "Rolls": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Kathi_Roll_Close_Up.jpg/1280px-Kathi_Roll_Close_Up.jpg",
    "Juices": "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg",
    "Tea": "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg",
    "Coffee": "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg"
  };

  const getImage = (name) => foodImages[name] || `https://via.placeholder.com/60x60?text=${name.charAt(0)}`;

  useEffect(() => {
    setMenuItems(menus[selectedCanteen] || []);
  }, [menus, selectedCanteen]);

  const handleAdd = () => {
    const trimmedName = newName.trim();
    const priceValue = parseFloat(newPrice);
    if (!trimmedName || isNaN(priceValue)) {
      alert("Enter valid name and price.");
      return;
    }

    const exists = menuItems.some((item) => item.name === trimmedName);
    if (exists) {
      alert("Item already exists.");
      return;
    }

    const newItem = {
      name: trimmedName,
      price: priceValue,
      available: true,
    };

    const updated = [...menuItems, newItem];
    setMenuItems(updated);
    updateMenu(selectedCanteen, updated);
    setNewName("");
    setNewPrice("");
  };

  const handleRemove = (name) => {
    const updated = menuItems.filter((item) => item.name !== name);
    setMenuItems(updated);
    updateMenu(selectedCanteen, updated);
  };

  const toggleAvailability = (name) => {
    const updated = menuItems.map((item) =>
      item.name === name ? { ...item, available: !item.available } : item
    );
    setMenuItems(updated);
    updateMenu(selectedCanteen, updated);
  };

  const handleOrderPrivilegeChange = (orderId) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId
        ? { ...order, isPrivileged: !order.isPrivileged }
        : order
    );
    setOrders(updatedOrders);
  };

  return (
    <div style={styles.container}>
      <h2>Staff Dashboard</h2>

      <div style={styles.canteenToggle}>
        <button
          onClick={() => setSelectedCanteen("A")}
          style={{
            ...styles.toggleButton,
            backgroundColor: selectedCanteen === "A" ? "#007bff" : "#ccc",
          }}
        >
          Canteen A
        </button>
        <button
          onClick={() => setSelectedCanteen("B")}
          style={{
            ...styles.toggleButton,
            backgroundColor: selectedCanteen === "B" ? "#007bff" : "#ccc",
          }}
        >
          Canteen B
        </button>
      </div>

      <h3>Manage Menu for Canteen {selectedCanteen}</h3>

      <div style={styles.inputRow}>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Item name"
          style={styles.input}
        />
        <input
          type="number"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
          placeholder="Price"
          style={styles.input}
        />
        <button onClick={handleAdd} style={styles.addButton}>Add</button>
      </div>

      <ul style={styles.list}>
        {menuItems.map((item, idx) => (
          <li key={idx} style={styles.listItem}>
            <img src={getImage(item.name)} alt={item.name} style={styles.image} />
            <div style={{ flexGrow: 1, textAlign: "left", marginLeft: "10px" }}>
              <strong>{item.name}</strong> — ₹{item.price} <br />
              <span style={{ color: item.available ? "green" : "red" }}>
                {item.available ? "Available" : "Unavailable"}
              </span>
            </div>
            <div>
              <button onClick={() => toggleAvailability(item.name)} style={styles.toggleButtonSmall}>
                Toggle
              </button>
              <button onClick={() => handleRemove(item.name)} style={styles.removeButton}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Orders button */}
      <button onClick={() => setShowOrders(!showOrders)} style={styles.addButton}>
        {showOrders ? "Hide Orders" : "View Orders"}
      </button>

      {/* Show orders section */}
      {showOrders && (
        <div style={styles.ordersContainer}>
          <h3>All Orders</h3>
          <ul style={styles.list}>
            {orders.map((order, idx) => (
              <li key={idx} style={styles.listItem}>
                <div>
                  <strong>User ID:</strong> {order.userId} <br />
                  <strong>Items:</strong> {order.items.map(item => item.name).join(", ")} <br />
                  <strong>Timestamp:</strong> {order.timestamp} <br />
                  <strong>Privileged:</strong>
                  <input
                    type="checkbox"
                    checked={order.isPrivileged}
                    onChange={() => handleOrderPrivilegeChange(order.id)}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    textAlign: "center",
    backgroundColor: "#f8f8f8",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  canteenToggle: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  toggleButton: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  inputRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "40%",
  },
  addButton: {
    padding: "10px 15px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: "10px 15px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  image: {
    width: "60px",
    height: "60px",
    borderRadius: "6px",
    objectFit: "cover",
  },
  toggleButtonSmall: {
    backgroundColor: "#f0ad4e",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    marginRight: "6px",
    cursor: "pointer",
  },
  removeButton: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
  },
  ordersContainer: {
    marginTop: "20px",
  },
};

export default StaffDashboard;
