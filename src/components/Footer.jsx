export default function Footer({
  itemsLeft,
  filter,
  onFilterChange,
  onClearCompleted,
}) {
 
  return (
    <footer className="footer">
      <span className="todo-count">{itemsLeft} items left</span>

      <TaskFilter
        currentFilter={filter}
        setFilter={onFilterChange}
      />

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}
