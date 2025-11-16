import React from "react";

function Sidebar({ sessions, onNewSession, onSelectSession }) {
  return (
    <div style={{ width: "250px", borderRight: "1px solid #ddd", padding: "15px" }}>
      <h3>Sessions</h3>
      
      <button
        onClick={onNewSession}
        style={{
          backgroundColor: "#4F46E5",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        New
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {sessions.length === 0 && (
          <p style={{ color: "#777" }}>No sessions yet.</p>
        )}

        {sessions.map((session) => (
          <li
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            style={{
              padding: "8px",
              border: "1px solid #eee",
              borderRadius: "5px",
              marginBottom: "8px",
              cursor: "pointer",
              background: "#f9f9f9",
            }}
          >
            {session.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
