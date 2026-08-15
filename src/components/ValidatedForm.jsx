import { useState } from "react";

function ValidatedForm({ onSubmit }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!message.trim()) {
      setError("Message is required");
      return;
    }

    setError("");
    onSubmit(message);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="message">Message</label>

      <input
        id="message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        aria-invalid={Boolean(error)}
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit">Send</button>
    </form>
  );
}

export default ValidatedForm;