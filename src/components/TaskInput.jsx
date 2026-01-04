import { useRef, useState } from 'react'
import calendarIcon from '../assets/calendario.png'

export default function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const dateRef = useRef(null)

  function openCalendar(e) {
    e.preventDefault()
    if (dateRef.current) {
      dateRef.current.showPicker()
    }
  }

  function handleSubmit() {
    if (!title.trim()) return

    onAdd({
      title,
      date,
      completed: false
    })

    setTitle('')
    setDate('')
  }

  return (
    <div className="task-input-wrapper">
      <input
        type="text"
        placeholder="Adicionar nova tarefa..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
      />

      <input
        ref={dateRef}
        type="date"
        className="hidden-date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />

      <button 
        type="button" 
        className={`deadline-btn ${date ? 'active' : ''}`} 
        onClick={openCalendar}
      >
        <img src={calendarIcon} alt="Calendário" />
        <span>
          {date ? new Date(date).toLocaleDateString('pt-BR', {timeZone: 'UTC'}) : 'Prazo'}
        </span>
      </button>

      <button type="button" className="add-btn" onClick={handleSubmit}>
        + Adicionar
      </button>
    </div>
  )
}