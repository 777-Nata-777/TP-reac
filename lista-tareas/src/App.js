import React, { useState } from 'react'
import './index.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [value, setValue] = useState('')
  const [spamCount, setSpamCount] = useState(0)
  const [animationActive, setAnimationActive] = useState(false)

  function handleChange(e) {
    setValue(e.target.value)
  }

  function addTask() {
    if (animationActive) return // Bloquea si está la animación
    setSpamCount(prev => prev + 1)

    if (!value || value.trim() === '') return
    const newTask = { id: Date.now(), text: value.trim() }
    setTasks(prev => [...prev, newTask])
    setValue('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTask()
  }

  function removeTask(id) {
    if (animationActive) return
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  // Texto dinámico del botón según spam
  function getButtonText() {
    if (spamCount >= 6) return '😼'
    if (spamCount >= 4) return '( •̀ ω •́ )✧'
    if (spamCount >= 2) return 'meow'
    return 'Agregar'
  }

  // Activa la animación cuando spam es muy alto
  if (spamCount >= 6 && !animationActive) {
    setAnimationActive(true)
    // Bloquear interacción: agregamos un listener vacío
    document.body.style.overflow = 'hidden'
  }

  return (
    <div className="app-container">
      <h1>Lista de Tareas</h1>

      <div className="task-input">
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Escriba una tarea..."
          disabled={animationActive}
        />
        <button type="button" onClick={addTask} disabled={animationActive}>
          {getButtonText()}
        </button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button type="button" onClick={() => removeTask(task.id)} disabled={animationActive}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className="empty-message">No hay tareas cargadas.</p>}

      {animationActive && (
        <div className="evil-overlay">
          <img src="/space.gif" alt="space" className="space-bg" />
          <div className="rainbow-top"></div>
          <div className="rainbow-bottom"></div>
          <div className="nyan-wrapper">
            <img src="/Nyan-cat.gif" alt="nyan cat" className="nyan-cat" />
            <div className="nyan-rainbow"></div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
