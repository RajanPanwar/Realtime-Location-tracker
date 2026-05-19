// Socket IO is a websocket library which is used for bidirectional communication between client and servers

const express = require("express");
const app = express();
const http = require("http");
const path = require("path");

const socketio = require("socket.io"); // socket io runs on http server
const server = http.createServer(app); // server gets created here
const io = socketio(server);

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", function (socket) {
  socket.on("send-location", function (data) {
    io.emit("recieve-location", { id: socket.id, ...data });
  });

  socket.on("disconnect", function () {
    io.emit("user-disconnected", socket.id);
  });
});

app.get("/", function (req, res) {
  res.render("index"); // rendering the page because of ejs
});

server.listen(8080);
