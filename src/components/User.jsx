import { use, useMemo } from "react";
import { useParams } from "react-router";

async function loadUser(username) {
  const res = await fetch("/users.json");
  const data = await res.json();
  return data[username];
}

export default function User() {
  const { username } = useParams();

  // `use()` unwraps the promise and suspends until resolved
  const userData = use(useMemo(() => loadUser(username), [username]));
  return (
    <div>
      <h2>👤 User Profile: {username}</h2>
      <p>{userData.name}</p>
      <p>{userData.age}</p>
    </div>
  );
}
