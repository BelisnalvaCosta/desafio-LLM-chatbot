const chat = document.getElementById('chat');
const input = document.getElementById('userInput');

let mode = "pharmacy"; // padrão
let consultorStep = 0;
let consultorAnswers = [];

// Mensagem inicial
window.onload = function() {
    appendMessage('Bot', '👋 Olá! Eu sou a Bella. Escolha um modo: 💊 Farmácia ou 🧠 Consultor de Automação.', 'bot-message');
};

// Mudar modo
function setMode(newMode) {
    mode = newMode;
    consultorStep = 0;
    consultorAnswers = [];

    if (mode === "pharmacy") {
        appendMessage('Bot', '💊 Você entrou no modo Farmácia! Pergunte sobre medicamentos, serviços ou horários.', 'bot-message');
    } else {
        appendMessage('Bot', '🧠 Você entrou no modo Consultor de Automação! Vou te fazer algumas perguntas para entender melhor.', 'bot-message');
        askConsultorQuestion();
    }
}

// Enviar mensagem
function sendMessage() {
    const userText = input.value.trim();
    if (userText === '') return;

    appendMessage('Você', userText, 'user-message');

    if (mode === "pharmacy") {
        processPharmacyInput(userText.toLowerCase());
    } else {
        processConsultorInput(userText);
    }

    input.value = '';
}

// Exibir mensagens
function appendMessage(sender, text, className) {
    const message = document.createElement('div');
    message.classList.add(className);
    message.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chat.appendChild(message);
    chat.scrollTop = chat.scrollHeight;
}

// ---------------- MODO FARMÁCIA ----------------
function processPharmacyInput(msg) {
    msg = msg.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // remove acentos

    if (msg.includes('oi') || msg.includes('ola') || msg.includes('bom dia') || msg.includes('boa tarde')) {
        appendMessage('Bot', '😊 Olá! Como posso te ajudar? Pergunte sobre medicamentos, serviços ou horários.', 'bot-message');

    } else if (msg.includes('dipirona')) {
        appendMessage('Bot', '💊 Dipirona disponível! Preço: R$ 8,50. Deseja reservar?', 'bot-message');

    } else if (msg.includes('amoxicilina')) {
        appendMessage('Bot', '💊 Temos Amoxicilina! Valor: R$ 25,90. Gostaria de reservar?', 'bot-message');

    } else if (msg.includes('buscopan')) {
        appendMessage('Bot', '💊 Buscopan está disponível por R$ 15,00. Deseja reservar?', 'bot-message');

    } else if (msg.includes('servico') || msg.includes('afericao') || msg.includes('pressao') || msg.includes('teste')) {
        appendMessage('Bot', '🩺 Fazemos aferição de pressão (gratuito) e testes de glicemia. Deseja agendar?', 'bot-message');

    } else if (msg.includes('horario') || msg.includes('funcionamento') || msg.includes('abre')) {
        appendMessage('Bot', '🕗 Funcionamos de segunda a sábado das 8h às 20h e domingos das 8h às 14h. Local: Av. Brasil, 123 - Centro.', 'bot-message');

    } else if (msg.includes('atendente') || msg.includes('humano')) {
        appendMessage('Bot', '🤝 Encaminhando para um atendente humano. Por favor, aguarde.', 'bot-message');

    } else {
        appendMessage('Bot', '😕 Desculpe, não entendi. Reformule sua pergunta ou digite "falar com atendente".', 'bot-message');
    }
}

// ---------------- MODO CONSULTOR ----------------
const consultorQuestions = [
    "Onde as pessoas perdem tempo com tarefas repetitivas?",
    "Quais processos exigem muito esforço para pouco resultado?",
    "O que poderia ser automatizado, sem perder o toque humano?",
    "Que tipo de dúvida ou decisão aparece toda hora?",
    "Que informação as pessoas vivem procurando, mas nunca encontram fácil?"
];

function askConsultorQuestion() {
    if (consultorStep < consultorQuestions.length) {
        appendMessage('Bot', consultorQuestions[consultorStep], 'bot-message');
    } else {
        finishConsultor();
    }
}

function processConsultorInput(answer) {
    consultorAnswers.push(answer);
    consultorStep++;
    askConsultorQuestion();
}

function finishConsultor() {
    localStorage.setItem("consultorAnswers", JSON.stringify(consultorAnswers));
    let summary = "📊 Aqui está o resumo das suas respostas:<br><ul>";
    consultorAnswers.forEach((ans, i) => {
        summary += `<li><strong>${consultorQuestions[i]}</strong> → ${ans}</li>`;
    });
    summary += "</ul> Obrigado por compartilhar! 🚀";
    appendMessage('Bot', summary, 'bot-message');
}

// ---------------- Limpar ----------------
function clearChat() {
    chat.innerHTML = '';
    appendMessage('Bot', '👋 Conversa limpa! Escolha um modo para começar: 💊 Farmácia ou 🧠 Consultor.', 'bot-message');
}

// Envio com Enter
input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});