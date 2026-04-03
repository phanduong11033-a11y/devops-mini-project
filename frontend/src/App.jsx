import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState("")

  // Lấy danh sách user
  const fetchUsers = async () => {
    const res = await axios.get('http://localhost:5000/users')
    setUsers(res.data)
  }

  // Thêm user
  const addUser = async () => {
    await axios.post('http://localhost:5000/users', { name })
    setName("")
    fetchUsers()
  }

  // chạy khi mở trang
  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h1>DevOps App</h1>

      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={addUser}>Add</button>

      <ul>
        {users.map((u) => (
          <li key={u._id}>{u.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App