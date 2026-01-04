import { useState } from 'react'
import '../styles/login.css'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!username || !password) return

    onLogin(username, password)
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-title">Gerenciador de Tarefas</h1>
        <p className="login-subtitle">Entre em sua conta</p>

        <input
          className="login-input"
          type="text"
          placeholder="Usuário"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          className="login-input"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="login-button" type="submit">
          Entrar
        </button>
      </form>
    </div>
  )
}

