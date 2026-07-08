import ChatBox from "./components/ChatBox";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>🤖 Ollama Chat</h1>
        <p>Chat with your local Llama 3.2 model</p>
        <ChatBox />
      </div>
    </div>
  );
}