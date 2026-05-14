interface Props {
  typingUser: string
}

export default function TypingIndicator({
  typingUser,
}: Props) {
  if (!typingUser) return null

  return (
    <p className="text-sm text-gray-500 italic mt-2">
      {typingUser}
    </p>
  )
}