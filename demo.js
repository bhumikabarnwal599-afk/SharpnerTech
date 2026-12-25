// Performs the required operations. Run once, while the server is running.
const BASE = `http://localhost:${process.env.PORT || 3000}/students`;

async function send(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  console.log(method, url, res.status, data);
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function run() {
  const dhoni = await send("POST", BASE, { name: "MS Dhoni", email: "dhoni@example.com", age: 42 });
  const virat = await send("POST", BASE, { name: "Virat Kohli", email: "virat.kohli@example.com", age: 35 });
  await send("PUT", `${BASE}/${dhoni.id}`, { name: "Captain Cool", email: "captaincool@example.com" });
  await send("DELETE", `${BASE}/${virat.id}`);
  await send("GET", BASE); // verify the deletion
}

run().catch((err) => console.error("Demo failed:", err.message));
