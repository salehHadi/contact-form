import React from "react";
import { styles } from "../style";

export default function FormBtn({
  hasBack,
  onBack,
  hasNext,
  onNext,
  disableNext,
}) {
  return (
    <div style={styles.buttonGroup}>
      {hasBack && (
        <button
          disabled={!hasBack}
          style={styles.secondaryButton}
          onClick={onBack}
        >
          Back
        </button>
      )}
      {hasNext && (
        <button
          disabled={disableNext}
          style={{
            ...styles.primaryButton,
            ...(disableNext ? styles.disabledButton : {}),
          }}
          onClick={onNext}
        >
          Next
        </button>
      )}
    </div>
  );
}
