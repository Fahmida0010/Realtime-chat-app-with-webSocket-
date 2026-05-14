interface Props {
  text: string
  isOwn: boolean
}

export default function MessageBubble({
  text,
  isOwn,
}: Props) {

  return (
    <div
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
        {text}
      </div>

    </div>
  )
}