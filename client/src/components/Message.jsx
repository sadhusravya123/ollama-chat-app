export default function Message({ sender, text }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: sender === "user" ? "flex-end" : "flex-start",
        marginBottom: "12px"
      }}
    >
      <div
        style={{
          background: sender === "user" ? "#2563eb" : "#f1f5f9",
          color: sender === "user" ? "#fff" : "#111",
          padding: "12px 16px",
          borderRadius: "12px",
          maxWidth: "75%",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          wordBreak: "break-word"
        }}
      >
        <strong>{sender === "user" ? "You" : "🤖 AI"}</strong>
        <br />
        {text}
      </div>
    </div>
  );
}