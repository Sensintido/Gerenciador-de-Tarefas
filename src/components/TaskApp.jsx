import TaskInput from './TaskInput'
import TaskList from './TaskList'
import logo from '../assets/logo.png'
import { useState } from 'react'

export default function TaskApp({
  user,
  onAdd,
  onToggle,
  onDelete,
  onEdit,
  onLogout
}) {
  const [filter, setFilter] = useState('all')

  const filteredTasks = user.tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <img src={logo} className="logo" alt="Logo" />
        <p className='subtitulo'>Pronto para Organizar seu dia?, {user.username}</p>
      </header>

      {/* INPUT */}
      <TaskInput onAdd={onAdd} />

      {/* FILTERS */}
      <div className="filters">
        <div className="buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            Todas
          </button>
          <button
            className={filter === 'active' ? 'active' : ''}
            onClick={() => setFilter('active')}
          >
            Ativas
          </button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Concluídas
          </button>
        </div>

        <button onClick={onLogout}>Sair</button>
      </div>

      {/* LISTA */}
      <TaskList
        tasks={filteredTasks}
        onToggle={onToggle}
        onDelete={onDelete}
        onEdit={onEdit}
      />
    </div>
  )
}
