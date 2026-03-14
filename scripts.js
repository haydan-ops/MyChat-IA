// Configurações
const API_CONFIG = {
    url: "https://api.groq.com/openai/v1/chat/completions",
    key: "gsk_zZrzLN...tiqtR3yyqabm" // Lembre-se: em produção use Backend!
};

// Seleção de elementos
const DOM = {
    input: document.getElementById('userInput'),
    btn: document.getElementById('btnEnviar'),
    loader: document.getElementById('loader'),
    resultadoArea: document.getElementById('resultadoArea'),
    respostaTexto: document.getElementById('respostaTexto')
};

/**
 * Simula o efeito de digitação para uma melhor experiência
 */
function typeEffect(element, text, speed = 15) {
    element.textContent = "";
    let i = 0;
    
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

/**
 * Função principal de comunicação com a API
 */
async function handleAskAI() {
    const question = DOM.input.value.trim();

    if (!question) return alert("Por favor, digite sua dúvida.");

    // Estado de carregamento
    DOM.btn.disabled = true;
    DOM.loader.style.display = "block";
    DOM.btn.firstElementChild.textContent = "Processando...";
    DOM.resultadoArea.hidden = false;
    DOM.respostaTexto.textContent = "Aguardando resposta...";

    try {
        const response = await fetch(API_CONFIG.url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer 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 `
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    { role: "system", content: "Você é um assistente sênior. Responda de forma executiva, clara e em português." },
                    { role: "user", content: question }
                ],
                temperature: 0.6
            })
        });

        if (!response.ok) throw new Error("Erro na comunicação com o servidor.");

        const data = await response.json();
        const aiMessage = data.choices[0].message.content;

        // Aplica o efeito visual de digitação
        typeEffect(DOM.respostaTexto, aiMessage);

    } catch (error) {
        DOM.respostaTexto.textContent = "Erro: Não foi possível obter uma resposta agora.";
        console.error("Critical Error:", error);
    } finally {
        // Restaura o estado original
        DOM.btn.disabled = false;
        DOM.loader.style.display = "none";
        DOM.btn.firstElementChild.textContent = "Perguntar";
    }
}

// Event Listeners
DOM.btn.addEventListener('click', handleAskAI);

// Enviar com Enter (Atalho profissional)
DOM.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleAskAI();
    }
});