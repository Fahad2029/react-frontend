const API = import.meta.env.VITE_API_URL;

export async function loginUser(payload) {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(payload),
  });
  
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data; // ✅ PURE DATA
}


export async function getAdminProducts() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/admin/products`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error("Unauthorized");
  }

  return res.json();
}

export async function createPaymentIntent(amount, productId) {
   console.log("API SEND →", amount, productId);
  const res = await fetch(`${API}/create-payment-intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      amount,
      product_id: productId }),
  });

  if (!res.ok) throw new Error('PaymentIntent request failed');
  return res.json();
}
