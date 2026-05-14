import { Message } from "@/types"

interface Props {
  message: Message
  currentUser: string
}

export default function MessageBubble({
  message,
  currentUser,
}: Props) {
  const isMe = message.user === currentUser

  return (
    <div
      className={`mb-3 flex ${
        isMe
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl ${
          isMe
            ? "bg-black text-white"
            : "bg-gray-200 text-black"
        }`}
      >
        <p className="text-xs font-bold mb-1">
          {message.user}
        </p>

        <p>{message.text}</p>
      </div>
    </div>
  )
}