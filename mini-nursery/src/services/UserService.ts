import axios from 'axios'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com/users'

export interface User {
  id: number
  name: string
  email?: string
  phone?: string
  company?: {
    name?: string
  }
  address?: {
    city?: string
    street?: string
  }
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await axios.get<User[]>(API_BASE_URL)
    return response.data
  } catch (error) {
    console.error('Error fetching users:', error)
    throw error
  }
}

export async function getUser(id: number): Promise<User> {
  try {
    const response = await axios.get<User>(`${API_BASE_URL}/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching user ${id}:`, error)
    throw error
  }
}
