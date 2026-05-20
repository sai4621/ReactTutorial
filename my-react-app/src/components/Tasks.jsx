import { useState } from "react";

function Task({ task, setTasks }) {
  const onDelete = (id) => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  return (
    <div className="task-card">
      <h3 className="task-title">
        {task.completed && <span>✅</span>}
        {task.title}
      </h3>
      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className={`task-status ${task.completed ? 'completed' : 'incomplete'}`}>
          {task.completed ? 'Completed' : 'Incomplete'}
        </span>
        <span className="task-date">{task.date}</span>
      </div>

      <div className="task-actions">
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;

