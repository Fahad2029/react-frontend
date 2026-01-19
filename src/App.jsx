import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import AdminProducts from "./pages/AdminProducts";
import ProductDetail from "./pages/ProductDetail";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={<Login setToken={setToken} />}
        />

        <Route
          path="/admin/products"
          element={
            token ? (
              <AdminProducts setToken={setToken} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/admin/products/:id"
          element={
            token ? (
              <ProductDetail setToken={setToken} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
