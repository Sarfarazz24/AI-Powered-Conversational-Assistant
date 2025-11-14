import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";

const router = express.Router();

//test
router.post("/test", async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "abc",
      title: "Testing New Thread!",
    });
    const response = await thread.save();
    res.send(response);
  } catch (err) {
    console.log(err);
    res.send(500).json({ error: "Failed to save to DB" });
  }
});
//GET ALL THE threads
router.get("/threads", async (req, res) => {
  try {
    let response = await Thread.find({}).sort({ updatedAt: -1 }); // sorted based on the updated one
    res.json(response);
    //display the Threads in the updated order of the route!;
  } catch (err) {
    console.log("Failed to Fetch the route");
    console.log(err);
  }
});

// GET THE Route using the ID!s
router.get("/thread/:threadId", async (req, res) => {
  let { threadId } = req.params;
  try {
    let thread = await Thread.findOne(threadId);
    if (!thread) {
      res.send(404).json("The Thread is Not Found!");
    }
    res.json(thread.messages);
  } catch (err) {
    console.log(err);
    res.send(500).json({ error: "Failed to Fetch the Chat!" });
  }
});

//DELETE THE ROUTER
router.delete("/thread/:threadId", async (req, res) => {
  let { threadId } = req.params;
  try {
    let thread = await Thread.findOneAndDelete(threadId);
    if (!thread) {
      res.status(404).json({ error: "Thread Not Found!" });
    }
    res.status(200).json({ success: "The Thread is deleted from DB!" });
  } catch (err) {
    res.send(500).json("Failed to Delete the Thread!");
  }
});

// old thread new msg
router.post("/chat", async (req, res) => {
  const { threadId, message } = req.body;
  if (!threadId || !message) {
    res.status(400).json({ error: "missing required Fields" });
  }
  try {
    let thread = await Thread.findOne(threadId);
    if (!thread) {
      // if there is no thread then create a new thread
      thread = new Thread({
        threadId,
        title: message,
        messages: [{ role: "user", content: message }],
      });
    } else {
      thread.messages.push({ role: "user", content: message });
    }

    const assistentReply = await getOpenAIAPIResponse(message); // get msg from db-->retrive old msg
    thread.messages.push({ role: "assistant", content: assistentReply }); //pushing new msg into DB
    thread.updatedAt = new Date(); // updated
    await thread.save();
    res.json({ reply: assistentReply }); // displaying in the frontend
  } catch (err) {
    console.log(err);
    res.send(500).json({ error: "Something went Wrong!" });
  }
});

export default router;
