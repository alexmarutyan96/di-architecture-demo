import React from "react";
import { CounterEntityApp } from "./features/counter/ui/index.app";
import { UserProfileEntityApp } from "./features/userProfile/ui/index.app";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "white",
            fontSize: "3rem",
            marginBottom: "1rem",
            textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
          }}
        >
          DI Architecture Demo
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "white",
            fontSize: "1.2rem",
            marginBottom: "3rem",
            textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
          }}
        >
          Clean Architecture with Dependency Injection Pattern
        </p>

        <div
          style={{
            display: "grid",
            gap: "2rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "1rem",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }}
          >
            <CounterEntityApp />
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "1rem",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }}
          >
            <UserProfileEntityApp />
          </div>
        </div>

        <div
          style={{
            marginTop: "3rem",
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            borderRadius: "12px",
            padding: "2rem",
            color: "white",
          }}
        >
          <h2 style={{ marginTop: 0 }}>Architecture Highlights:</h2>
          <ul style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
            <li>
              <strong>DI Pattern:</strong> Dependencies injected via di()
              function
            </li>
            <li>
              <strong>Feature-Sliced Design:</strong> Features organized by
              domain
            </li>
            <li>
              <strong>Separation of Concerns:</strong> Model, UI, and Entity
              layers
            </li>
            <li>
              <strong>Testability:</strong> Easy to mock dependencies for
              testing
            </li>
            <li>
              <strong>Type Safety:</strong> Full TypeScript support
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
