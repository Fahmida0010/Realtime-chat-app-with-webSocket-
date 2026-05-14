"use client"

import { useEffect, useState } from "react"
import { Message } from "../types"
import { socket } from "../lib/socket"
import ChatBox from "../components/ChatBox"
import TypingIndicator from "../components/TypingIndicator"

export default function ChatPage() {
  const [messages, setMessages] =
    useState<Message[]>([])

  const [text, setText] = useState("")

  const [user, setUser] = useState("")

  const [onlineUsers, setOnlineUsers] =
    useState(0)

  const [typingUser, setTypingUser] =
    useState("")

  useEffect(() => {
    const username =
      localStorage.getItem("chat-user")

    if (username) {
      setUser(username)
    }

    socket.on(
      "receive-message",
      (message: Message) => {
        setMessages((prev) => [
          ...prev,
          message,
        ])
      }
    )

    socket.on(
      "online-users",
      (count: number) => {
        setOnlineUsers(count)
      }
    )

    socket.on(
      "user-typing",
      (name: string) => {
        setTypingUser(
          `${name} is typing...`
        )

        setTimeout(() => {
          setTypingUser("")
        }, 1000)
      }
    )

    return () => {
      socket.off("receive-message")

      socket.off("online-users")

      socket.off("user-typing")
    }
  }, [])

  const sendMessage = () => {
    if (!text.trim()) return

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

        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">
            Live Chat
          </h1>

          <p>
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
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage()
              }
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