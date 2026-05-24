import React from "react";
import SliderCaptcha from "rc-slider-captcha";
import useSliderCaptcha from "../hooks/useSliderCaptcha";
import { useNavigate } from "react-router-dom";

export default function SliderCaptchaValidator() {
  const naviagtion = useNavigate();
  const { verified, handleRequestPuzzle, handleVerify } = useSliderCaptcha();
  const start = () => {
    if (!verified) {
      alert("Please solve the slider puzzle first!");
      return;
    }
    naviagtion("form");
  };
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <SliderCaptcha
          request={handleRequestPuzzle}
          onVerify={handleVerify}
          bgSize={{ width: 216, height: 143.1 }}
          puzzleSize={{ width: 49, height: 143.1 }}
          tipText={{
            default: "Slide to verify",
            error: "Verification failed, try again",
            success: "Success!",
          }}
        />

        <button onClick={start} style={styles.button}>
          Start the Form
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  button: {
    marginTop: "20px",
    width: "100%",
    padding: "12px 24px",
    background: "#111111",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
};
