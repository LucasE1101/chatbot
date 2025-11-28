function registerUser() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Preencha todos os campos!");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);
    localStorage.setItem("loggedIn", "true");

    alert("Usuário registrado com sucesso!");
    showChatbotButton();
}

function loginUser() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("password").value;

    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");

    if (user === savedUser && pass === savedPass) {
        localStorage.setItem("loggedIn", "true");
        alert("Login realizado com sucesso!");
        showChatbotButton();
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// Cria o botão do ChatBot dinamicamente
function showChatbotButton() {
    const accessDiv = document.getElementById("chatbot-access");
    accessDiv.innerHTML = "";

    const btn = document.createElement("button");
    btn.textContent = "Acessar ChatBot";
    btn.onclick = () => { window.location.href = "chatbot.html"; };
    btn.classList.add("neon-button");

    accessDiv.appendChild(btn);
}

// Logout: remove login e redireciona
function logoutUser() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

// Exibe botão automaticamente se usuário já estiver logado
window.onload = function() {
    if (localStorage.getItem("loggedIn") === "true") {
        showChatbotButton();
    }
};

