import { Message } from "../types"

interface Props {
  messages: Message[]
  currentUser: string
}

export default function ChatBox({
  messages,
  currentUser,
}: Props) {

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-50">

      {messages.map((msg, index) => {

        const isOwn =
          msg.sender === currentUser

        return (

          <div
            key={index}
            className={`flex mb-3 ${
              isOwn
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`px-4 py-2 rounded-2xl max-w-[70%] ${
                isOwn
                  ? "bg-green-500 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >

              <p className="text-xs font-bold mb-1">
                {msg.sender}
              </p>

              <p>{msg.text}</p>

            </div>

          </div>

        )
      })}
    </div>
  )
}