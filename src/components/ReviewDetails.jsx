import React from "react";
import { styles as generalStyle } from "../style";
import { useNavigate } from "react-router-dom";

export default function ReviewDetails({ data, setCurrentStep }) {
  const navigate = useNavigate();
  return (
    <div style={generalStyle.container}>
      <h2 style={styles.title}>Review Details</h2>
      <p style={styles.subtitle}>
        Please confirm your information before submitting
      </p>

      <div style={styles.infoCard}>
        <div style={styles.infoRow}>
          <span style={styles.label}>Name</span>
          <span style={styles.value}>{data?.username || "N/A"}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.label}>Age</span>
          <span style={styles.value}>
            {data?.age ? `${data.age} years old` : "N/A"}
          </span>
        </div>
      </div>

      <div style={styles.buttonGroup}>
        <button
          style={styles.secondaryButton}
          onClick={() => setCurrentStep((prev) => prev - 1)}
        >
          Back
        </button>
        <button
          style={styles.primaryButton}
          onClick={() => navigate("/submission-success")}
        >
          Submit Form
        </button>
      </div>
    </div>
  );
}
const styles = {
  title: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#111111",
    marginBottom: "4px",
    marginTop: 0,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 0,
    fontSize: "13px",
    color: "#666666",
    marginBottom: "24px",
    textAlign: "center",
  },
  infoCard: {
    width: "100%",
    backgroundColor: "#fafafa",
    border: "1px solid #eaeaea",
    borderRadius: "8px",
    padding: "12px 16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "28px",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "8px",
    borderBottom: "1px solid #f1f1f1",
  },
  label: {
    fontSize: "13px",
    fontWeight: "500",
    color: "#888888",
  },
  value: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#111111",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    width: "100%",
  },
  primaryButton: {
    flex: 2,
    padding: "12px",
    background: "#111111",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  disabledButton: {
    background: "#e0e0e0",
    color: "#a1a1a1",
    cursor: "not-allowed",
    border: "1px solid #d6d6d6",
  },
  secondaryButton: {
    flex: 1,
    padding: "12px",
    background: "transparent",
    color: "#666666",
    border: "1px solid #eaeaea",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};
