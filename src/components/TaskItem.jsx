import { useState } from 'react'
import calendarIcon from '../assets/calendario.png'
import editIcon from '../assets/caneta.png'
import deleteIcon from '../assets/lixeira.png'



export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [value, setValue] = useState(task.title)

  function handleEdit() {
    onEdit(task.id, value)
    setIsEditing(false)
  }
function formatDate(date) {
    const today = new Date().toDateString()
    const taskDate = new Date(date).toDateString()

    if (taskDate === today) return 'Hoje'
    return new Date(date).toLocaleDateString('pt-BR')
    }

  return (
    <li className={`task-card ${task.completed ? 'done' : ''}`}>
      <div className="left">
        <button
          className={`check ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
        />

        {isEditing ? (
          <input
            className="edit-input"
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleEdit()}
          />
        ) : (
          <span>{task.title}</span>
        )}
      </div>

      <div className="right">
        {task.date && (
          <span className="badge date">
            <img src={calendarIcon} alt="Data" />
            {formatDate(task.date)}
          </span>
        )}

        {isEditing ? (
          <button className="icon" onClick={handleEdit}></button>
        ) : (
          <button className="icon-btn edit" onClick={() => setIsEditing(true)}>
            <img src={editIcon} alt="Editar" />
          </button>
        )}

        <button className="icon-btn delete" onClick={() => onDelete(task.id)}>
          <img src={deleteIcon} alt="Excluir" />
        </button>
      </div>
    </li>
  )
}
