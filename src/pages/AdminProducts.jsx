import { useEffect, useState } from "react";
import { getAdminProducts } from "../services/api";
import { useNavigate } from "react-router-dom"; 
import { logout } from "../services/auth";
import StripeCheckout from "../components/StripeCheckout";

export default function AdminProducts({ setToken }) {
  const navigate = useNavigate(); 
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAdminProducts()
      .then(data => setProducts(data))
      .catch(() => setError("Unauthorized or token expired"));
  }, []);

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

 return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Admin Products</h2>
        {/* 1️⃣ Logout Button */}
     <button
        type="button" // ✅ important
        onClick={() => logout(setToken, navigate)}
        style={{
          padding: "8px 15px",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>

      </div>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  }}
>
  {products.map((product) => (
    <div
      key={product.id}
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* 🔹 CLICKABLE PRODUCT AREA */}
      <div
        onClick={() => navigate(`/admin/products/${product.id}`)}
        style={{
          cursor: "pointer",
          textAlign: "center",
        }}
      >
        <img
          src={product.image || "https://via.placeholder.com/200"}
          alt={product.title}
          style={{
            width: "200px",
            height: "200px",
            objectFit: "cover",
            borderRadius: "10px",
            marginBottom: "10px",
          }}
        />
        <h3 style={{ fontSize: "18px", margin: "5px 0" }}>
          {product.title}
        </h3>
        <p style={{ fontSize: "14px", color: "#555", margin: "5px 0" }}>
          Vendor: {product.vendor}
        </p>
        <p style={{ fontWeight: "bold", margin: "5px 0" }}>
          ${product.price}
        </p>
        {product.status === 'sold' ? (
  <span className="text-red-500 font-bold">Sold</span>
) : (
  <>
    <p
      style={{
        fontSize: "14px",
        color: product.inventory_quantity > 0 ? "green" : "red",
        margin: "5px 0",
      }}
    >
      {product.inventory_quantity} in stock
    </p>

    {/* 🔹 STRIPE AREA */}
    <div
      style={{ width: "100%", marginTop: "10px" }}
      onClick={(e) => e.stopPropagation()}
    >
      <StripeCheckout
        amount={Math.round(product.price * 100)}
        productId={product.id}
        
      />
    </div>
  </>
)}
  </div>
</div>
  ))}
</div>
</div>
  );
}
