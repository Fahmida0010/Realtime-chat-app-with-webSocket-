export interface User {
  id: string
  name: string
}

export interface Message {
  sender: string
  receiverId: string
  text: string
}