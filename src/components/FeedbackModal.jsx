import { useState } from "react";

export default function FeedbackModal({ initial = "", onSubmit, onClose }) {
  const [value, setValue] = useState(initial);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modalHead">
          <h3>Provide Additional Feedback</h3>
          <button type="button" className="closeBtn" aria-label="Close" onClick={onClose}>✕</button>
        </div>
        <textarea
          rows={5}
          placeholder="Tell us what went wrong..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="button" className="modalSubmit" onClick={() => onSubmit(value.trim())}>
          Submit
        </button>
      </div>
    </div>
  );
}