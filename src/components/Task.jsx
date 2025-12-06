import { useState } from 'react';

export default function Task({
  id,
  description,
  created,
  completed,
  toggleTask,
  deleteTask,
  editTask,
  formatDate,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(description);

  const handleSubmit = (e) => {
    e.preventDefault();
    editTask(id, text);
    setIsEditing(false);
  };

  return (
    <li className={completed ? 'completed' : isEditing ? 'editing' : ''}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={completed}
          onChange={() => toggleTask(id)}
        />

        <label onDoubleClick={() => setIsEditing(true)}>
          <span className="description">{description}</span>
          <span className="created">
            created {formatDate(created, { addSuffix: true })}
          </span>
        </label>

        <button
          className="icon icon-edit"
          onClick={() => setIsEditing(true)}
        ></button>
        <button
          className="icon icon-destroy"
          onClick={() => deleteTask(id)}
        ></button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="edit"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleSubmit}
          />
        </form>
      )}
    </li>
  );
}
