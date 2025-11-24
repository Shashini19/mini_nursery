import { useState, useEffect } from 'react'
import { getUsers, type User } from '../services/UserService'
import '../styles/PeopleDropdown.css'

interface PeopleDropdownProps {
  onSelect?: (user: User) => void
}

export default function PeopleDropdown({ onSelect }: PeopleDropdownProps) {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getUsers()
        setUsers(data)
      } catch (err) {
        setError(`Failed to load users: ${err instanceof Error ? err.message : 'Unknown error'}`)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  const handleSelectUser = (userId: number) => {
    const user = users.find(u => u.id === userId)
    if (user) {
      setSelectedUser(user)
      onSelect?.(user)
    }
  }

  if (loading) {
    return (
      <div className="people-dropdown card mb-4">
        <div className="card-body text-center">
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 mb-0 small text-muted">Loading users...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger mb-4 small" role="alert">
        {error}
      </div>
    )
  }

  return (
    <div className="people-dropdown">
      <div className="card mb-4">
        <div className="card-body">
          <h6 className="card-title mb-2">Select a Person</h6>
          <select
            className="form-select form-select-sm"
            onChange={(e) => handleSelectUser(Number(e.target.value))}
            defaultValue=""
          >
            <option value="">-- Choose a user --</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedUser && (
        <div className="card">
          <div className="card-body">
            <h6 className="card-title">{selectedUser.name}</h6>
            {selectedUser.email && (
              <p className="card-text small mb-1">
                <strong>Email:</strong> {selectedUser.email}
              </p>
            )}
            {selectedUser.phone && (
              <p className="card-text small mb-1">
                <strong>Phone:</strong> {selectedUser.phone}
              </p>
            )}
            {selectedUser.company?.name && (
              <p className="card-text small mb-1">
                <strong>Company:</strong> {selectedUser.company.name}
              </p>
            )}
            {selectedUser.address?.city && (
              <p className="card-text small">
                <strong>City:</strong> {selectedUser.address.city}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
