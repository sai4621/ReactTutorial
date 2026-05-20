import Task from "./Tasks";
import { useState } from "react";

function TaskBoard({ tasks, setTasks }) {
  return (
    <div className="task-board">
      <h2>Your Tasks</h2>
      <p>Here you can manage your tasks</p>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Add your first task above to get started!</p>
        </div>
      ) : (
        <div className="tasks-grid">
          {tasks.map((task) => (
            <Task key={task.id} task={task} setTasks={setTasks} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskBoard;

