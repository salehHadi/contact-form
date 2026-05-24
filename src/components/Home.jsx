import React from "react";
import SliderCaptchaValidator from "./SliderCaptchaValidator";

export default function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <SliderCaptchaValidator />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    backgroundColor: "#212121",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "24px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
    border: "1px solid #eaeaea",
  },
};
