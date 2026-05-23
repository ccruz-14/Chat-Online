// Conecta el cliente con el servidor de Socket.io en tiempo real
const socket = io();

// Captura de elementos de la interfaz para poder manipularlos
const loginScreen = document.getElementById('login-screen');
const chatScreen = document.getElementById('chat-screen');
const usernameInput = document.getElementById('username-input');
const joinBtn = document.getElementById('join-btn');
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

// Evento para cuando el usuario hace clic en "Unirse"
joinBtn.addEventListener('click', () => {
    const name = usernameInput.value.trim();
    if (name) {
        socket.emit('set username', name);
        loginScreen.style.display = 'none';
        chatScreen.style.display = 'flex';
    }
});

//Evento para cuando el usuario envía un mensaje en el chat
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value) {
        socket.emit('chat message', input.value);
        input.value = '';
    }
});

// Escucha los mensajes que el servidor retransmite en tiempo real
socket.on('chat message', (data) => {
    const item = document.createElement('li'); // Crea un nuevo elemento de lista
    // Aplicar color asignado por el servidor
    item.innerHTML = `<b style="color: ${data.color}">${data.username}:</b> ${data.message}`;
    messages.appendChild(item);// Agrega el mensaje visualmente a la pantalla
    window.scrollTo(0, document.body.scrollHeight);
});