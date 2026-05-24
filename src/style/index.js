export const styles = {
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
  disabledButton: {
    background: "#e0e0e0", // Clean, light grey background
    color: "#a1a1a1", // Faded grey text for clear visual hierarchy
    cursor: "not-allowed", // Interactivity block cursor
    border: "1px solid #d6d6d6",
    boxShadow: "none", // Strips out active state elevations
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
