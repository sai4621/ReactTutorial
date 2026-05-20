import { useState } from "react";
import TaskBoard from "./components/TaskBoard";
import Task from "./components/Tasks";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="app-container">
      <div className="task-input-section">
        <h1>Task Manager</h1>
        <p>Organize your tasks and boost your productivity</p>
        <div className="input-group">
          <input
            type="text"
            className="task-input"
            placeholder="Enter your task"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button
            className="add-task-btn"
            onClick={() => {
              if (inputValue.trim()) {
                const newTask = {
                  id: Date.now(),
                  title: inputValue,
                  description: "",
                  completed: false,
                  date: new Date().toISOString().split("T")[0],
                };
                setTasks([...tasks, newTask]);
                setInputValue(""); // Clear the input after adding
              }
            }}
          >
            Add Task
          </button>
        </div>
      </div>

      <TaskBoard tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;

