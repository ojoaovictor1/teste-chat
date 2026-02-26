const express = require('express');
const path = require('path');

const app = express();
const server = require('http').createServer(app);
const io = require('socket.io')(server);

app.use(express.static(path.join(__dirname, 'public')));

app.set('views', path.join(__dirname, 'public'));
app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');

app.use('/', (req, res) => {
    res.render('index.html');
});

let mensagens = [];

io.on('connection', (socket) => {
    console.log('socket conectado' . concat(socket.id));

    socket.on('mandando_msg', (msg) => {
        mensagens.push(msg);
        socket.broadcast.emit('recebendo_msg', msg);
    });
});


server.listen(3000);