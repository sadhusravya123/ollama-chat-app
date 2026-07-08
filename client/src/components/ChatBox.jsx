import { useState } from "react";
import axios from "axios";
import Message from "./Message";
import Loader from "./Loader";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage
      }
    ]);

    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: userMessage
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Unable to connect to Ollama."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div
        style={{
          height: "400px",
          overflowY: "auto",
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "15px",
          background: "#fafafa",
          marginBottom: "15px"
        }}
      >
        {messages.length === 0 && (
          <div
            style={{
              color: "#888",
              textAlign: "center",
              marginTop: "150px"
            }}
          >
            👋 Start chatting with Ollama...
          </div>
        )}

        {messages.map((msg, index) => (
          <Message
            key={index}
            sender={msg.sender}
            text={msg.text}
          />
        ))}

        {loading && <Loader />}
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px"
        }}
      >
        <input
          style={{ flex: 1 }}
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>

      <button
        style={{
          width: "100%",
          marginTop: "15px"
        }}
        onClick={() => setMessages([])}
      >
        🗑 Clear Chat
      </button>
    </>
  );
}