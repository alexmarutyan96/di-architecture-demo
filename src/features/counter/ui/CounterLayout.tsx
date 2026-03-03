import React from "react";

interface CounterLayoutProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export const CounterLayout: React.FC<CounterLayoutProps> = ({
  count,
  onIncrement,
  onDecrement,
  onReset,
}) => {
  return (
    <div
      style={{
        padding: "2rem",
        border: "2px solid #4CAF50",
        borderRadius: "8px",
        maxWidth: "400px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#4CAF50" }}>Counter Entity</h2>
      <div
        style={{
          fontSize: "3rem",
          textAlign: "center",
          margin: "1rem 0",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        {count}
      </div>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          marginTop: "1rem",
        }}
      >
        <button
          onClick={onDecrement}
          style={{
            padding: "0.75rem 1.5rem",
            fontSize: "1.2rem",
            cursor: "pointer",
            background: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          -
        </button>
        <button
          onClick={onReset}
          style={{
            padding: "0.75rem 1.5rem",
            fontSize: "1rem",
            cursor: "pointer",
            background: "#9E9E9E",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Reset
        </button>
        <button
          onClick={onIncrement}
          style={{
            padding: "0.75rem 1.5rem",
            fontSize: "1.2rem",
            cursor: "pointer",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};
