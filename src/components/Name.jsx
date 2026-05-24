import React from "react";
import FormBtn from "./FormBtn";

export default function Name({
  hasNext,
  hasBack,
  onNext,
  onBack,
  data,
  handleChange,
}) {
  const username = data?.username || "";

  const isInvalid = username.trim().length < 3;

  return (
    <div style={styles.container}>
      <label htmlFor="name-input" style={styles.label}>
        Name
      </label>
      <input
        id="name-input"
        type="text"
        placeholder="Add your name"
        style={styles.input}
        name="username"
        value={data.username}
        onChange={handleChange}
      />

      <FormBtn
        hasNext={hasNext}
        disableNext={isInvalid}
        hasBack={hasBack}
        onNext={onNext}
        onBack={onBack}
      />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "24px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
    border: "1px solid #eaeaea",
    justifyContent: "center",
  },
  label: {
    fontSize: "24px",
    marginBottom: "12px",
    fontWeight: "600",
    color: "#181818",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "6px",
    border: "1px solid #eaeaea",
    backgroundColor: "#ffffff",
    fontSize: "18px",
    color: "#111111",
    width: "320px",
    outline: "none",
    transition: "border-color 0.2s ease",
  },

  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    gap: "24px",
    width: "100%",
    marginTop: "24px",
  },
  primaryButton: {
    flex: 1,
    padding: "12px",
    background: "#3972ec",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    width: "100%",
    transition: "background 0.2s ease",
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
