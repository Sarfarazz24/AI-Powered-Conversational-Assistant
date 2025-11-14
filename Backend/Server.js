// import OpenAI from "openai";
// import "dotenv/config";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
// });

// const response = await client.responses.create({
//   model: "gpt-4o",
//   input: "Are semicolons optional in JavaScript?",
// });

// console.log(response.output_text);

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "joke about college in one line",
  });
  console.log(response.text);
}

main();

import express from "express";
const PORT = 8080;
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chartRoutes from "./routes/chat.js";

const app = express();
app.use(express.json());
app.use(cors());
app.use("/api", chartRoutes);

app.listen(PORT, (req, res) => {
  console.log(` Server is running on PORT ${PORT}`);
  connectDB(); // call to database
});

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected successfully to DB");
  } catch (err) {
    console.log(`Failed to Connect to DB `, err);
  }
};

// Testing the appicatoin
app.post("/test", async (req, res) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: req.body.message }],
        },
      ],
    }),
  };

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      options
    );

    const data = await response.json();

    // Gemini’s reply is inside candidates[0].content.parts[0].text
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "No reply";

    res.send(reply);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error occurred");
  }
});
