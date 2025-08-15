import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Entrance() {
  const { signup } = useAuth();
  const [name, setName] = useState("");

  // TODO: call signup when form is submitted
  function handleSubmit(event) {
    event.preventDefault();
    if (name.trim()) {
      signup(name.trim());
    }
  }

  return (
    <>
      <h1>Cave Entrance</h1>
      <p>Your journey has brought you to the base of a rocky mountain.</p>
      <p>
        The quickest path forward is through the mountain&apos;s winding tunnels, but
        a sturdy metal gate sits closed before you.
      </p>
      <p>
        Two giant badgers stand guard on either side of the gate, their eyes
        fixed on you. The one on the left opens its mouth, and with a deep,
        rumbling voice, it asks, &quot;Who approaches? Speak your name.&quot;
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <button>Respond</button>
      </form>
    </>
  );
}
