import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { OrderProvider } from "./context/OrderContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  React.createElement(
    BrowserRouter,
    null,
    React.createElement(
      OrderProvider,
      null,
      React.createElement(App)
    )
  )
);
