import { Message } from "@/types"
import MessageBubble from "./MessageBubble"

interface Props {
  messages: Message[]
  currentUser: string
}

export default function ChatBox({
  messages,
  currentUser,
}: Props) {
  return (
    <div className="h-[400px] overflow-y-auto border rounded-2xl p-4 mb-3 bg-gray-50">
      {messages.length === 0 ? (
        <p className="text-center text-gray-400 mt-10">
          No messages yet
        </p>
      ) : (
        messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            currentUser={currentUser}
          />
        ))
      )}
    </div>
  )
}