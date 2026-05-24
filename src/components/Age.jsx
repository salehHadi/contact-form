import React from "react";
import { styles } from "../style";
import FormBtn from "./FormBtn";

export default function Age({
  hasNext,
  hasBack,
  onNext,
  onBack,
  handleChange,
  data,
}) {
  const isInvalid =
    data?.age === "" || Number(data?.age) < 10 || Number(data?.age) > 100;

  return (
    <div style={styles.container}>
      <label htmlFor="Age-input" style={styles.label}>
        Age
      </label>
      <input
        id="Age-input"
        type="number"
        min={1}
        name="age"
        placeholder="Add your Age"
        value={data.age}
        style={styles.input}
        onKeyDown={(e) => ["-", "e", "E"].includes(e.key) && e.preventDefault()}
        onInput={(e) => handleChange(e)}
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
