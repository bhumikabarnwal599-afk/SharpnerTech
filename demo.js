// Run while the server is running: npm run demo
const BASE = `http://localhost:${process.env.PORT || 3000}/users`;

async function send(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  console.log(method, url, res.status, data);
  if (!res.ok && res.status !== 404) throw new Error(data.error);
  return data;
}

async function run() {
  const { id } = await send("POST", BASE, { name: "Virat Kohli", email: "virat.kohli@example.com" });
  await send("PUT", `${BASE}/${id}`, { name: "King Kohli", email: "king.kohli@example.com" });
  await send("DELETE", `${BASE}/${id}`);
  await send("DELETE", `${BASE}/${id}`); // expected 404: user no longer exists
}

run().catch((err) => console.error("Demo failed:", err.message));
