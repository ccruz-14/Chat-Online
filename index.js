const express = require('express'); //Crea servidor web
const http = require('http'); //requerimiento para un servidor HTTP nativo
const { Server } = require('socket.io'); //Tiempo real
const path = require('path'); //maneja rutas de archivos sin importar si el servidor

//Inicialización del Servidor
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public'))); //Comparte interfaz visual

//Arreglo de colores (8)
const COLORS = [
    '#e74c3c', '#3498db', '#2ecc71', '#f1c40f', 
    '#9b59b6', '#1abc9c', '#e67e22', '#34495e'
];

//Se inicia el conteo de personas que inician sesión
let userCount = 0;

io.on('connection', (socket) => {
    // Asignar color basado en el orden de entrada.
    //Utilizando la lógica del operador módulo
    const userColor = COLORS[userCount % COLORS.length];
    userCount++; 
    //Contador para que el siguiente usuario reciba el color que sigue

    console.log('Nuevo usuario conectado');
    //Evidencia en la terminal del servidor, para mostrar conexión nueva exitosa


    // Escuchar cuando el usuario se une
    socket.on('set username', (username) => {
        // Sanitización 
        socket.username = username.replace(/<[^>]*>?/gm, ''); 
        socket.color = userColor;
    });

    // Escuchar mensajes
    socket.on('chat message', (msg) => {
        const cleanMsg = msg.replace(/<[^>]*>?/gm, '');
        
        if (cleanMsg.trim() !== '') {
            io.emit('chat message', {
                username: socket.username,
                message: cleanMsg,
                color: socket.color
            });
        }
    });

    socket.on('disconnect', () => {
        console.log('Usuario desconectado');
    });
});

// Inicia el servidor
const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Accesible en red local via IP: Puerto ${PORT}`);
});