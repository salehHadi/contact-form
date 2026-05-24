import { useState } from "react";

export default function UseForm() {
  const MAXIMUM_STEP = 3;
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    username: "",
    age: null,
  });

  const updateFormData = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? (value === "" ? null : Number(value)) : value,
    }));
  };

  const handleNext = () => {
    if (currentStep >= MAXIMUM_STEP) {
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStep <= 1) {
      return;
    }
    setCurrentStep((prev) => prev - 1);
  };

  return {
    formData,
    currentStep,
    updateFormData,
    handleNext,
    handleBack,
    hasNext: currentStep < MAXIMUM_STEP,
    hasBack: currentStep > 1,
    MAXIMUM_STEP,
    setCurrentStep,
  };
}
