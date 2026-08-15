function ChatMessage({ type, content }) {
  if (type === "user") {
    return (
      <div>
        <h2>User</h2>
        <p>{content}</p>
      </div>
    );
  }

  if (type === "assistant") {
    return (
      <div>
        <h2>Assistant</h2>
        <p>{content}</p>
      </div>
    );
  }

  if (type === "tool") {
    return (
      <div>
        <h2>Tool Result</h2>
        <p>{content}</p>
      </div>
    );
  }

  if (type === "pending") {
    return (
      <div>
        <h2>Assistant</h2>
        <p>Thinking...</p>
      </div>
    );
  }

  if (type === "streaming") {
    return (
      <div>
        <h2>Assistant</h2>
        <p>{content}</p>
        <span aria-label="streaming">Streaming...</span>
      </div>
    );
  }

  if (type === "error") {
    return (
      <div role="alert">
        <h2>Error</h2>
        <p>{content}</p>
      </div>
    );
  }

  return null;
}

export default ChatMessage;