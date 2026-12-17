const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");

function addMessage(message, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = sender === "user"
        ? "message user-message"
        : "message bot-message";

    if (sender === "bot") {
        const icon = document.createElement("span");
        icon.textContent = "🤖";
        messageDiv.appendChild(icon);
    }

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    messageDiv.appendChild(paragraph);
    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function askQuestion(question) {
    chatInput.value = question;
    sendMessage();
}

async function sendMessage() {
    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user");
    chatInput.value = "";

    const loading = document.createElement("div");
    loading.className = "message bot-message";
    loading.textContent = "🤖 Thinking...";
    chatBox.appendChild(loading);

    try {
        const response = await fetch("/api/assistant", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        loading.remove();

        if (!response.ok) {
            throw new Error(data.error || "Assistant request failed");
        }

        addMessage(
            data.answer || "Sorry, I couldn't generate a response.",
            "bot"
        );

    } catch (error) {
        loading.remove();
        addMessage(
            "Unable to connect to the assistant. Please check whether Flask is running.",
            "bot"
        );

        console.error(error);
    }
}