import { useEffect, useState } from 'react'
import Login from './pages/Login'
import TaskInput from './components/TaskInput'
import TaskApp from './components/TaskApp'
import TaskList from './components/TaskList'

function getUsers() {
  return JSON.parse(localStorage.getItem('users')) || []
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users))
}

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userId = localStorage.getItem('currentUser')
    if (!userId) return

    const users = getUsers()
    const found = users.find(u => u.id === userId)
    setUser(found)
  }, [])

  function handleLogin(username, password) {
    let users = getUsers()
    let found = users.find(u => u.username === username)

    if (!found) {
      found = {
        id: crypto.randomUUID(),
        username,
        password,
        tasks: []
      }
      users.push(found)
      saveUsers(users)
    }

    if (found.password !== password) {
      alert('Senha incorreta')
      return
    }

    localStorage.setItem('currentUser', found.id)
    setUser(found)
  }

  function updateUserTasks(updatedTasks) {
    const users = getUsers()
    const index = users.findIndex(u => u.id === user.id)

    users[index].tasks = updatedTasks
    saveUsers(users)
    setUser(users[index])
  }

  function addTask(task) {
    updateUserTasks([
      ...user.tasks,
      { ...task, id: crypto.randomUUID() }
    ])
  }

  function toggleTask(id) {
    updateUserTasks(
      user.tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  function deleteTask(id) {
    updateUserTasks(user.tasks.filter(t => t.id !== id))
  }

  function editTask(id, title) {
    updateUserTasks(
      user.tasks.map(t =>
        t.id === id ? { ...t, title } : t
      )
    )
  }

  function logout() {
    localStorage.removeItem('currentUser')
    setUser(null)
  }

  if (!user) {
  return <Login onLogin={handleLogin} />
}

  return (
  <TaskApp
    user={user}
    onAdd={addTask}
    onToggle={toggleTask}
    onDelete={deleteTask}
    onEdit={editTask}
    onLogout={logout}
  />
)
}
