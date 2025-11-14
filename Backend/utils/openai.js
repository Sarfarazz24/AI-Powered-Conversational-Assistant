import "dotenv/config";
import { model } from "mongoose";
import { Content } from "openai/resources/containers/files/content.js";

const getOpenAIAPIResponse = async (message) => {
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

    return reply;
  } catch (err) {
    console.error(err);
    res.status(500).send("Error occurred");
  }
};

export default getOpenAIAPIResponse;
