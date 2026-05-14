"use client"

import { useEffect, useState } from "react"

import { socket } from "../lib/socket"

import ChatBox from "../components/ChatBox"

import Sidebar from "../components/Sidebar"

import {
  Message,
  User,
} from "../types"

export default function ChatPage() {

  const [messages, setMessages] =
    useState<Message[]>([])

  const [users, setUsers] =
    useState<User[]>([])

  const [selectedUser, setSelectedUser] =
    useState<User | null>(null)

  const [text, setText] =
    useState("")

  const [currentUser, setCurrentUser] =
    useState("")

  useEffect(() => {

    const username =
      localStorage.getItem("chat-user")

    if (username) {

      setCurrentUser(username)

      socket.emit("join", username)
    }

    socket.on(
      "users",
      (data: User[]) => {

        setUsers(data)
      }
    )

    socket.on(
      "receive-message",
      (message: Message) => {

        setMessages((prev) => [
          ...prev,
          message,
        ])
      }
    )

    return () => {

      socket.off("users")

      socket.off(
        "receive-message"
      )
    }

  }, [])

  const sendMessage = () => {

    if (
      !text.trim() ||
      !selectedUser
    )
      return

    const message = {
      sender: currentUser,
      receiverId:
        selectedUser.id,
      text,
    }

    socket.emit(
      "private-message",
      message
    )

    setText("")
  }

  return (
    <main className="h-screen flex bg-gray-200">

      <Sidebar
        users={users}
        currentUser={currentUser}
        selectedUser={selectedUser}
        setSelectedUser={
          setSelectedUser
        }
      />

      <div className="flex-1 flex flex-col">

        <div className="bg-white border-b p-4 shadow-sm">

          <h1 className="text-xl font-bold">

            {selectedUser
              ? selectedUser.name
              : "Select User"}

          </h1>

        </div>

        <ChatBox
          messages={messages.filter(
            (msg) =>
              selectedUser &&
              (msg.receiverId ===
                selectedUser.id ||
                msg.sender ===
                  selectedUser.name)
          )}
          currentUser={currentUser}
        />

        {selectedUser && (

          <div className="bg-white p-4 flex gap-2 border-t">

            <input
              type="text"
              placeholder="Type message..."
              className="flex-1 border p-3 rounded-2xl outline-none"
              value={text}
              onChange={(e) =>
                setText(
                  e.target.value
                )
              }
              onKeyDown={(e) => {
                if (
                  e.key === "Enter"
                ) {
                  sendMessage()
                }
              }}
            />

            <button
              onClick={sendMessage}
              className="bg-black text-white px-6 rounded-2xl"
            >
              Send
            </button>

          </div>

        )}

      </div>

    </main>
  )
}