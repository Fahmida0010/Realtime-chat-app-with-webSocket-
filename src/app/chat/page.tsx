"use client"

import ChatBox from "@/src/components/ChatBox"
import TypingIndicator from "@/src/components/TypingIndicator"
import { socket } from "@/src/lib/socket"
import { Message } from "@/src/types"
import { useEffect, useState } from "react"

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])

  const [text, setText] = useState("")

  const [user, setUser] = useState("")

  const [onlineUsers, setOnlineUsers] =
    useState(0)

  const [typingUser, setTypingUser] =
    useState("")

  useEffect(() => {
    fetch("/api/socket")

    const username =
      localStorage.getItem("chat-user")

    if (username) {
      setUser(username)
    }

    socket.on("receive-message", (message) => {
      setMessages((prev) => [
        ...prev,
        message,
      ])
    })

    socket.on("online-users", (count) => {
      setOnlineUsers(count)
    })

    socket.on("user-typing", (name) => {
      setTypingUser(`${name} is typing...`)

      setTimeout(() => {
        setTypingUser("")
      }, 1000)
    })

    return () => {
      socket.off("receive-message")

      socket.off("online-users")

      socket.off("user-typing")
    }
  }, [])

  const sendMessage = () => {
    if (!text) return

    const message: Message = {
      id: Date.now().toString(),
      user,
      text,
    }

    socket.emit("send-message", message)

    setText("")
  }

  const handleTyping = () => {
    socket.emit("typing", user)
  }

  return (
    <main className="h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-[500px] bg-white rounded-3xl shadow-xl p-5">

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">
            Live Chat
          </h1>

          <p className="text-sm font-medium">
            Online: {onlineUsers}
          </p>
        </div>

        <ChatBox
          messages={messages}
          currentUser={user}
        />

        <TypingIndicator
          typingUser={typingUser}
        />

        <div className="flex gap-2 mt-3">
          <input
            type="text"
            placeholder="Type message..."
            className="flex-1 border p-3 rounded-2xl outline-none"
            value={text}
            onChange={(e) => {
              setText(e.target.value)

              handleTyping()
            }}
          />

          <button
            onClick={sendMessage}
            className="bg-black text-white px-5 rounded-2xl"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  )
}