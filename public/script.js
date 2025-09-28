const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const messages = document.getElementById("messages");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userText = input.value;
    addMessage(userText, "user");
    input.value = ""; 

    const message = await inferLLM(userText);
    addMessage(message, "bot");
});

function addMessage(text, sender){
    const div = document.createElement("div");
    div.classList.add("message", sender);
    div.textContent = text;

    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

async function inferLLM(message){
    const response = await fetch("http://localhost:1921/api/llm", 
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        }
    );

    const LLMMessage = await response?.json();
    return LLMMessage?.message;
}