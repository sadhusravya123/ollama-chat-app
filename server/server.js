const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("🚀 Ollama Chat Backend is Running!");
});

// Chat Route
app.post("/chat", async (req, res) => {
    const { message } = req.body;

    try {
        const response = await axios.post(
            "http://localhost:11434/api/generate",
            {
                model: "llama3.2",
                prompt: message,
                stream: false
            }
        );

        res.json({
            reply: response.data.response
        });

    } catch (err) {
        console.error(err.message);

        res.status(500).json({
            reply: "Unable to connect to Ollama. Make sure Ollama is running."
        });
    }
});

app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});