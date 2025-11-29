// loadUser.js
export async function loadUser() {
  const res = await fetch("/users.json");
  const data = await res.json();
  return data[username];
}
