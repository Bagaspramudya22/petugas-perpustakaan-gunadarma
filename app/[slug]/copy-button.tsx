"use client";

import { useState } from "react";

type CopyButtonProps = {
  value: string;
  label: string;
  tone: "light" | "dark";
};

export default function CopyButton({ value, label, tone }: CopyButtonProps) {
  const [feedback, setFeedback] = useState("");

  async function copyValue() {
    try {
      if (!navigator.clipboard) {
        setFeedback("Clipboard tidak tersedia. Silakan salin secara manual.");
        return;
      }

      await navigator.clipboard.writeText(value);
      setFeedback(`${label} berhasil disalin.`);
    } catch {
      setFeedback("Gagal menyalin. Silakan salin secara manual.");
    }
  }

  return (
    <div className="profile-copy-control">
      <button
        type="button"
        className={`profile-copy-button ${
          tone === "dark" ? "profile-dark-copy-button" : "profile-light-copy-button"
        }`}
        onClick={copyValue}
        aria-label={`Salin ${label}`}
      >
        {feedback.includes("berhasil") ? "Tersalin" : "Salin"}
      </button>
      <span className="profile-copy-feedback" role="status" aria-live="polite">
        {feedback}
      </span>
    </div>
  );
}
