import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const app = express();
const server = createServer(app);
const io = new Server(server);

// ES Modules mein __dirname nikalne ka tarika
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'index.html'));
});

// Real-time Connection Logic
io.on('connection', (socket) => {
    console.log('User Connect Hua:', socket.id);

    // 1. Server se sirf us bande ko message bhejna jo connect hua hai
    socket.emit('welcome', { message: 'Welcome to the Server!' });

    // 2. Jab user disconnect ho
    socket.on('disconnect', () => {
        console.log('User Chala Gaya 🏃');
    });
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server chal raha hai: http://localhost:${PORT}`);
});