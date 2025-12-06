import Task from './Task';

export default function TaskList({
  tasks,
  toggleTask,
  deleteTask,
  editTask,
  formatDate,
}) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          {...task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
          formatDate={formatDate}
        />
      ))}
    </ul>
  );
}
