const API = import.meta.env.VITE_API_URL;

export async function login(email, password) {

  const res = await fetch(`${API}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) throw new Error('Invalid credentials');

  return res.json(); // { token, user }
}

export async function logout(setToken, navigate) {
  const token = localStorage.getItem("token");

  if (token) {
    await fetch(`${import.meta.env.VITE_API_URL}/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  localStorage.removeItem("token");
  setToken(null);
  navigate("/login");
}


