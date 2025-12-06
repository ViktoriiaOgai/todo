export default function Footer({
  itemsLeft,
  filter,
  onFilterChange,
  onClearCompleted,
}) {
 
  return (
    <footer className="footer">
      <span className="todo-count">{itemsLeft} items left</span>

      <ul className="filters">
        <li>
          <button
            onClick={() => onFilterChange('all')}
            className={filter === 'all' ? 'selected' : ''}
          >
            All
          </button>
        </li>
        <li>
          <button
            onClick={() => onFilterChange('active')}
            className={filter === 'active' ? 'selected' : ''}
          >
            Active
          </button>
        </li>
        <li>
          <button
            onClick={() => onFilterChange('completed')}
            className={filter === 'completed' ? 'selected' : ''}
          >
            Completed
          </button>
        </li>
      </ul>

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}
