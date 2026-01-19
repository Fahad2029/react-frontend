import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAdminProducts } from "../services/api";
import { logout } from "../services/auth";

export default function ProductDetail({ setToken }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      // ❌ Token missing → logout
      logout(setToken, navigate);
      return;
    }

    getAdminProducts()
      .then(data => {
        const p = data.find(prod => prod.id === parseInt(id));
        if (p) setProduct(p);
        else setError("Product not found");
      })
      .catch(() => setError("Unauthorized or token expired"));
  }, [id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <button onClick={() => navigate(-1)}>← Back</button>
        <button onClick={() => logout(setToken, navigate)} style={{ backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "5px", padding: "5px 10px" }}>
          Logout
        </button>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <img
          src={product.image || "https://via.placeholder.com/300"}
          alt={product.title}
          style={{ width: "300px", height: "300px", objectFit: "cover", borderRadius: "10px" }}
        />
        <div style={{ maxWidth: "600px" }}>
          <h2>{product.title}</h2>
          <p><strong>Vendor:</strong> {product.vendor}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <p>
            <strong>Inventory:</strong>{" "}
            <span style={{ color: product.inventory_quantity > 0 ? "green" : "red" }}>
              {product.inventory_quantity}
            </span>
          </p>
          <p><strong>Handle:</strong> {product.handle}</p>
          {product.body_html && <div dangerouslySetInnerHTML={{ __html: product.body_html }} />}
        </div>
      </div>
    </div>
  );
}
