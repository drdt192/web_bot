import express from "express";
import cors from "cors";
import { config } from "dotenv";
config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/llm", async (req, res) => {
    console.log("REQUEST RECIEVED!:", req.body.message);
    const output = await inferLLM(req.body.message);
    console.log("LLM OUTPUT:", output);
    res.json({ message: output });
});

app.listen(1921, () => {
    console.log("LLM online at http://localhost:1921/api/llm");
});


async function inferLLM(message){
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}` 
        },
        body: JSON.stringify({ 
            model: "llama-3.1-8b-instant",
            messages: [
                { role: "system", content: "You are 'Zero', Lumi's personal AI."},
                { role: "user", content: message }
            ]
        })
    });

    const data = await response.json();
    return data?.choices[0]?.message?.content;
}