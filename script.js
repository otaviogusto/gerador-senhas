/**
 * LOGICA DO GERADOR DE SENHAS
 * Este script controla a geração de caracteres aleatórios, 
 * atualização da interface e funcionalidade de copiar.
 */

// 1. Selecionando os elementos do HTML que vamos usar
const passwordOutput = document.getElementById('password-output');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthValue = document.getElementById('length-value');
const toast = document.getElementById('toast');

// Seletores das opções de caracteres
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');

// Seletores do medidor de força
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

// 2. Mapas de caracteres para gerar a senha
const characterSets = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    number: '0123456789',
    symbol: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

/**
 * Função principal para gerar a senha aleatória
 */
function generatePassword() {
    let charset = '';
    let password = '';

    // Adiciona os conjuntos de caracteres baseados no que o usuário marcou
    if (uppercaseEl.checked) charset += characterSets.upper;
    if (lowercaseEl.checked) charset += characterSets.lower;
    if (numbersEl.checked) charset += characterSets.number;
    if (symbolsEl.checked) charset += characterSets.symbol;

    // Se nenhuma opção estiver marcada, não gera nada
    if (charset === '') {
        passwordOutput.value = '';
        updateStrength(0);
        return;
    }

    const length = lengthSlider.value;

    // Loop para escolher caracteres aleatórios até atingir o tamanho desejado
    for (let i = 0; i < length; i++) {
        // Pega um índice aleatório dentro do tamanho do conjunto disponível
        const randomIndex = Math.floor(Math.random() * charset.length);
        // Adiciona o caractere correspondente à senha
        password += charset[randomIndex];
    }

    // Mostra a senha no campo de texto
    passwordOutput.value = password;
    
    // Atualiza a barra de força
    updateStrength(calculateStrength(password, length));
}

/**
 * Calcula a pontuação de força da senha (simples)
 * @param {string} password 
 * @param {number} length 
 */
function calculateStrength(password, length) {
    let score = 0;
    
    // Pontuação por tamanho
    if (length > 8) score += 25;
    if (length > 15) score += 25;

    // Pontuação por diversidade de caracteres
    let variations = 0;
    if (/[a-z]/.test(password)) variations++;
    if (/[A-Z]/.test(password)) variations++;
    if (/[0-9]/.test(password)) variations++;
    if (/[^a-zA-Z0-9]/.test(password)) variations++;

    score += (variations * 12.5);

    return Math.min(score, 100);
}

/**
 * Atualiza visualmente a barra de força e o texto
 * @param {number} score 
 */
function updateStrength(score) {
    strengthBar.style.width = `${score}%`;

    if (score === 0) {
        strengthBar.style.backgroundColor = 'transparent';
        strengthText.innerText = 'SIGNAL: -';
    } else if (score < 40) {
        strengthBar.style.backgroundColor = '#D3081E'; // NASA Red (Critical)
        strengthText.innerText = 'SIGNAL: CRITICAL';
    } else if (score < 75) {
        strengthBar.style.backgroundColor = '#F1C116'; // Helios Gold (Caution)
        strengthText.innerText = 'SIGNAL: NOMINAL';
    } else {
        strengthBar.style.backgroundColor = '#67C7EB'; // Space Cyan (Secure)
        strengthText.innerText = 'SIGNAL: ENCRYPTED';
    }
}

/**
 * Função para copiar o texto para a área de transferência
 */
function copyToClipboard() {
    const password = passwordOutput.value;
    
    if (!password) return;

    // API moderna de Clipboard
    navigator.clipboard.writeText(password).then(() => {
        // Mostra o Toast (balão de aviso)
        toast.classList.add('show');
        
        // Esconde o Toast depois de 3 segundos
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    });
}

// --- EVENT LISTENERS (Escutadores de Eventos) ---

// Ao clicar no botão de gerar
generateBtn.addEventListener('click', generatePassword);

// Ao clicar no botão de copiar
copyBtn.addEventListener('click', copyToClipboard);

// Ao mexer no slider de tamanho, atualiza o número exibido em tempo real
lengthSlider.addEventListener('input', (e) => {
    lengthValue.innerText = e.target.value;
    generatePassword(); // Gera uma nova senha instantaneamente ao mudar o tamanho
});

// Gera uma senha inicial assim que a página carrega
window.addEventListener('DOMContentLoaded', generatePassword);
