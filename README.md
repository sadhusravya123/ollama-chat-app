Setup Instructions

 1. Clone the Repository
git clone <your-repository-url>
cd ollama-chat-app

 2. Install Dependencies

Backend
cd server
npm install

Frontend
cd client
npm install

 3. Install Ollama
Download and install Ollama from:
https://ollama.com/download

 4. Download the Llama 3.2 Model
ollama pull llama3.2


 5. Start the Ollama Model
ollama run llama3.2

6. Start the Backend Server
cd server
npm run dev

 7. Start the Frontend
cd client
npm run dev

 8. Open the Application
Open the URL displayed by Vite (typically `http://localhost:5173` or `http://localhost:5174`) in your browser.

9. Start Chat
- Type a message in the input box.
- Receive responses from the local Llama 3.2 model.
- View the conversation history.
- Click **Clear Chat** to reset the chat.
