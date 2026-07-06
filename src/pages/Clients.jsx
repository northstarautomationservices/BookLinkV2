import { useEffect, useState } from "react";

export default function Clients() {
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem("clients");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const addClient = () => {
    if (!name) return;

    setClients([
      ...clients,
      {
        id: Date.now(),
        name,
        notes,
      },
    ]);

    setName("");
    setNotes("");
  };

  const deleteClient = (id) => {
    setClients(clients.filter((client) => client.id !== id));
  };

  return (
    <div style={{ color: "white" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Clients
      </h1>

      <div style={{ display: "grid", gap: "10px", maxWidth: "400px", marginBottom: "20px" }}>
        <input
          placeholder="Client name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ ...inputStyle, minHeight: "80px" }}
        />

        <button onClick={addClient} style={buttonStyle}>
          Add Client
        </button>
      </div>

      <div style={{ display: "grid", gap: "10px" }}>
        {clients.map((client) => (
          <div key={client.id} style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>{client.name}</strong>
                <p style={{ color: "#a1a1aa" }}>{client.notes || "No notes"}</p>
              </div>

              <button
                onClick={() => deleteClient(client.id)}
                style={deleteStyle}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "#18181b",
  color: "white",
};

const buttonStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#3b82f6",
  color: "white",
  cursor: "pointer",
};

const cardStyle = {
  padding: "12px",
  borderRadius: "10px",
  background: "#18181b",
  border: "1px solid #27272a",
};

const deleteStyle = {
  background: "#ef4444",
  border: "none",
  color: "white",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};