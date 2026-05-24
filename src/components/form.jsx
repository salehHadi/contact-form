import React from "react";
import Name from "./Name";
import Age from "./Age";
import ReviewDetails from "./ReviewDetails";
import UseForm from "../hooks/useForm";

export default function Form() {
  const {
    formData,
    currentStep,
    updateFormData,
    handleNext,
    handleBack,
    hasNext,
    hasBack,
    handleSubmit,
    MAXIMUM_STEP,
    setCurrentStep,
  } = UseForm();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Name
            data={formData}
            handleChange={updateFormData}
            onNext={handleNext}
            onBack={handleBack}
            hasNext={hasNext}
            hasBack={hasBack}
          />
        );
      case 2:
        return (
          <Age
            data={formData}
            handleChange={updateFormData}
            onNext={handleNext}
            onBack={handleBack}
            hasNext={hasNext}
            hasBack={hasBack}
          />
        );
      case 3:
        return (
          <ReviewDetails
            data={formData}
            onSubmit={handleSubmit}
            setCurrentStep={setCurrentStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={styles.screenWrapper}>
      <div style={styles.cardContainer}>
        <div style={styles.progressBar}>
          الخطوة {currentStep} من {MAXIMUM_STEP}
        </div>
        <div>{renderStep()}</div>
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
    backgroundColor: "#212121",
  },
  cardContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 40px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
    border: "1px solid #eaeaea",
    width: "100%",
    maxWidth: "360px",
  },
  progressBar: {
    fontSize: "24px",
    color: "#888888",
    marginBottom: "24px",
    fontWeight: "500",
  },
};
