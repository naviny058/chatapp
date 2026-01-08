const cors = require('cors')
const { server: socketServer } = require('socket.io')
const http = require('http')
const express = require('express');

const app = express();

const server = http.createServer(app);

const io = new socketServer(server, {
  cors: {
    origin: ['http:localhost:5173']
  }
});
const userSocketMap = {};// {userId:{socketId:socketId , isTyping:isTyping}}

function getReceiverSocketId(userId) {
  return userSocketMap[userId]
}
io.on("connection", (socket) => {
  console.log('user connected ', socket.id);

  const userId = socket.handshak.query.userId;
  const isTyping = socket.handshak.query.isTyping;

  if (userId) {
    userSocketMap[userId] = { socketId: socket.id, isTyping: isTyping }
  }

  // io.emit() is used to send event to all the connected client;
  io.emit("getOnlineUser", Object.key(userSocketMap))

  socket.on('disconnect', () => {
    console.log("user disconnect ", socket.id);
    delete userSocketMap[userId];
    io.emit('getOnlineUser', Object.key(userSocketMap))
  })
});

module.exports = {
  app, server, io
}