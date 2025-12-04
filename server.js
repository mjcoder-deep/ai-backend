const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const API_KEY = "AIzaSyBUn2MlO7l9Sx5vMOhx_IAcLqZcE4BBKEY"; 

app.post("/generate", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/imagetext:generate?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: { text: prompt } })
      }
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
