import React, { createContext, useContext, useState, useEffect } from "react";
import menuData from "../data/menuData";

const OrderContext = createContext();

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");
  const [isPrivileged, setIsPrivileged] = useState(false); // ✅ new
  const [orders, setOrders] = useState([]);
  const [menus, setMenus] = useState(menuData);

  // 👇 Try to load privilege from localStorage when component mounts
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("loggedInUser"));
    if (userInfo) {
      setUserId(userInfo.userId);
      setRole(userInfo.role);
      setIsPrivileged(userInfo.isPrivileged || false); // read from storage
    }
  }, []);

  // Function to prioritize orders based on exam privilege
  const prioritizeOrders = (orders) => {
    return orders.sort((a, b) => (a.isPrivileged ? -1 : 1)); // Exam-privileged orders first
  };

  // Place an order, with the isPrivileged flag
  const placeOrder = (canteenId, item, quantity = 1) => {
    const order = {
      userId,
      canteenId,
      items: [{ name: item, quantity }],
      timestamp: new Date().toLocaleString(),
      isPrivileged, // ✅ include the isPrivileged flag
    };

    // Add new order and prioritize orders
    setOrders((prev) => prioritizeOrders([...prev, order]));
  };

  // Clear all orders
  const clearOrders = () => {
    setOrders([]);
  };

  // Update the menu for a given canteen
  const updateMenu = (canteenId, newMenu) => {
    setMenus((prev) => ({
      ...prev,
      [canteenId]: newMenu,
    }));
  };

  return (
    <OrderContext.Provider
      value={{
        role,
        setRole,
        userId,
        setUserId,
        isPrivileged,
        setIsPrivileged,
        orders,
        setOrders,
        placeOrder,
        clearOrders,
        menus,
        updateMenu,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
