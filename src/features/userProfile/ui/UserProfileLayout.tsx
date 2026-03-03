import React from "react";
import { UserProfile } from "../model/types";

interface UserProfileLayoutProps {
  user: UserProfile;
  isLoading: boolean;
}

export const UserProfileLayout: React.FC<UserProfileLayoutProps> = ({
  user,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div
        style={{
          padding: "2rem",
          border: "2px solid #2196F3",
          borderRadius: "8px",
          maxWidth: "400px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "1.5rem", color: "#2196F3" }}>Loading...</div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "2rem",
        border: "2px solid #2196F3",
        borderRadius: "8px",
        maxWidth: "400px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#2196F3", marginTop: 0 }}>
        User Profile Entity
      </h2>
      <div style={{ marginTop: "1rem" }}>
        <div style={{ marginBottom: "1rem" }}>
          <strong style={{ color: "#666" }}>Name:</strong>
          <div style={{ fontSize: "1.2rem", marginTop: "0.25rem" }}>
            {user.name}
          </div>
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <strong style={{ color: "#666" }}>Email:</strong>
          <div style={{ fontSize: "1.2rem", marginTop: "0.25rem" }}>
            {user.email}
          </div>
        </div>
        <div>
          <strong style={{ color: "#666" }}>Role:</strong>
          <div style={{ fontSize: "1.2rem", marginTop: "0.25rem" }}>
            {user.role}
          </div>
        </div>
      </div>
    </div>
  );
};
