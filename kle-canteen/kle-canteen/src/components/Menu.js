import React, { useState, useEffect } from "react";
import { useOrder } from "../context/OrderContext";

function Menu() {
  const { menus, placeOrder, isPrivileged, setIsPrivileged } = useOrder();
  const [selectedCanteen, setSelectedCanteen] = useState("");
  const [quantities, setQuantities] = useState({});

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
    document.body.className = "menu-background";
    return () => { document.body.className = ""; };
  }, []);

  const handleQuantityChange = (item, value) => {
    const quantity = Math.max(1, parseInt(value) || 1);
    setQuantities({ ...quantities, [item]: quantity });
  };

  const handleOrder = (item) => {
    const quantity = quantities[item] || 1;
    placeOrder(selectedCanteen, item, quantity, isPrivileged); // Pass `isPrivileged` to placeOrder
    alert(`Order placed: ${quantity} x ${item} from Canteen ${selectedCanteen}`);
  };

  return React.createElement("div", { className: "menu-wrapper" },
    React.createElement("div", { className: "container" },
      React.createElement("h2", null, "Select Canteen"),
      React.createElement("select", {
        value: selectedCanteen,
        onChange: (e) => setSelectedCanteen(e.target.value)
      },
        React.createElement("option", { value: "" }, "-- Select Canteen --"),
        React.createElement("option", { value: "A" }, "Canteen A"),
        React.createElement("option", { value: "B" }, "Canteen B")
      ),

      React.createElement("div", { style: { marginTop: "10px" } },
        React.createElement("label", null,
          React.createElement("input", {
            type: "checkbox",
            checked: isPrivileged,
            onChange: (e) => setIsPrivileged(e.target.checked)
          }),
          "\u00A0 I am an exam-privileged user"
        )
      ),

      isPrivileged && React.createElement("div", { className: "privileged-banner" }, 
        "You have fast processing for your order!")
      ,

      selectedCanteen && menus[selectedCanteen] && React.createElement("div", null,
        React.createElement("h3", null, `Menu for Canteen ${selectedCanteen}`),
        ...menus[selectedCanteen].map((item, idx) => React.createElement("div", {
          key: idx,
          className: "menu-item",
          style: { display: "flex", alignItems: "center", marginBottom: "10px" }
        },
          React.createElement("div", {
            style: {
              width: "60px",
              height: "60px",
              backgroundImage: `url(${getImage(item.name)})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "6px",
              marginRight: "10px",
              border: "1px solid #eee"
            }
          }),
          React.createElement("div", { style: { flexGrow: 1 } },
            React.createElement("strong", null, item.name),
            React.createElement("div", null, `₹${item.price}`),
            !item.available && React.createElement("div", { style: { color: "red" } }, "Not Available")
          ),
          item.available && React.createElement("div", { style: { display: "flex", alignItems: "center" } },
            React.createElement("input", {
              type: "number",
              min: "1",
              value: quantities[item.name] || 1,
              onChange: (e) => handleQuantityChange(item.name, e.target.value),
              style: { width: "60px", marginRight: "10px" }
            }),
            React.createElement("button", { onClick: () => handleOrder(item.name) }, "Order")
          )
        ))
      )
    )
  );
}

export default Menu;
