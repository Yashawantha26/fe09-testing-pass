function ToolResult({ name, result }) {
  return (
    <section aria-label="Tool result">
      <h2>{name}</h2>
      <p>{result}</p>
    </section>
  );
}

export default ToolResult;