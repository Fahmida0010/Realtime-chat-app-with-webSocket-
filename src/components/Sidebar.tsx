import { User } from "../types"

interface Props {
  users: User[]
  currentUser: string
  selectedUser: User | null
  setSelectedUser: (user: User) => void
}

export default function Sidebar({
  users,
  currentUser,
  selectedUser,
  setSelectedUser,
}: Props) {

  return (
    <div className="w-[280px] border-r bg-white p-4">

      <h1 className="text-2xl font-bold mb-5">
        Chats
      </h1>

      <div className="space-y-2">

        {users
          .filter(
            (user) =>
              user.name !== currentUser
          )
          .map((user) => (

            <div
              key={user.id}
              onClick={() =>
                setSelectedUser(user)
              }
              className={`p-3 rounded-2xl cursor-pointer transition ${
                selectedUser?.id ===
                user.id
                  ? "bg-black text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >

              <h2 className="font-semibold">
                {user.name}
              </h2>

              <p className="text-xs opacity-70">
                ID: {user.id.slice(0, 6)}
              </p>

            </div>

          ))}
      </div>
    </div>
  )
}