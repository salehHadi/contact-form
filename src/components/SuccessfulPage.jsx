import React from "react";
import { useNavigate } from "react-router-dom";

export default function SuccessfulPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.screenWrapper}>
      <div style={styles.cardContainer}>
        {/* أيقونة صح خضراء بسيطة وعصرية */}
        <div style={styles.iconCircle}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 style={styles.title}>Form send successfully</h2>
        <p style={styles.subtitle}>
          Thank you, form been saved in our database
        </p>

        <button onClick={() => navigate("/")} style={styles.button}>
          Back to Home Page
        </button>
      </div>
    </div>
  );
}

const styles = {
  screenWrapper: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  cardContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "24px 32px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
    border: "1px solid #eaeaea",
    width: "100%",
    maxWidth: "360px",
    textAlign: "center",
  },
  iconCircle: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    backgroundColor: "#ECFDF5",
    marginBottom: "20px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#111111",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666666",
    lineHeight: "1.5",
    marginBottom: "28px",
  },
  button: {
    width: "100%",
    padding: "12px 24px",
    background: "#111111",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
};
