export default function TaskFilters({ filter, setFilter, activeCount }) {
  return (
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
          Completas
        </button>
      </div>

      <span>{activeCount} tarefas ativas</span>
    </div>
  )
}
