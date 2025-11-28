// Verifica login
const savedUser = localStorage.getItem("username");
const savedPass = localStorage.getItem("password");

if (!savedUser || !savedPass) {
    alert("Você precisa estar logado para acessar o ChatBot.");
    window.location.href = "index.html";
}

// API Gemini
const API_KEY = "AIzaSyCZV6aP-pbHyw-5hTrPTxrntVXa7eswNZ4";

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);
    messageDiv.innerHTML = text.replace(/\n/g, "<br>");
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
    const userText = userInput.value.trim();
    if (userText === "") return;

    addMessage(userText, "user");
    userInput.value = "";

    addMessage("Digitando...", "bot");
    const loading = chatMessages.lastChild;

    try {
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: userText }] }]
            })
        });

        const result = await response.json();
        loading.remove();

        const botMessage = result.candidates?.[0]?.content?.parts?.[0]?.text;
        addMessage(botMessage || "Não consegui responder.", "bot");

    } catch (err) {
        loading.remove();
        addMessage("Erro de conexão.", "bot");
    }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });
