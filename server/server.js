const { Server } = require("socket.io")

const io = new Server(3001, {
  cors: {
    origin: "*",
  },
})

let users = []

io.on("connection", (socket) => {

  console.log("User connected")

  socket.on("join", (username) => {

    const existingUser = users.find(
      (u) => u.id === socket.id
    )

    if (!existingUser) {

      users.push({
        id: socket.id,
        name: username,
      })
    }

    io.emit("users", users)
  })

  socket.on(
    "private-message",
    (message) => {

      io.to(
        message.receiverId
      ).emit(
        "receive-message",
        message
      )

      io.to(socket.id).emit(
        "receive-message",
        message
      )
    }
  )

  socket.on("disconnect", () => {

    users = users.filter(
      (user) =>
        user.id !== socket.id
    )

    io.emit("users", users)

    console.log("User disconnected")
  })
})

console.log(
  "Socket server running on port 3001"
)