const { Server } = require("socket.io")

const io = new Server(3001, {
  cors: {
    origin: "http://localhost:3000",
  },
})

let onlineUsers = 0

io.on("connection", (socket) => {
  console.log("User connected")

  onlineUsers++

  io.emit("online-users", onlineUsers)

  socket.on("send-message", (message) => {
    io.emit("receive-message", message)
  })

  socket.on("typing", (name) => {
    socket.broadcast.emit(
      "user-typing",
      name
    )
  })

  socket.on("disconnect", () => {
    console.log("User disconnected")

    onlineUsers--

    io.emit("online-users", onlineUsers)
  })
})

console.log("Socket server running on port 3001")