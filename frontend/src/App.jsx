import { useEffect, useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useTask } from "./context/TaskContext";

function App() {
  const [newTask, setNewTask] = useState('');

  const {tasks, isLoading, fetchData, addTask, toggleTask, deleteTask} = useTask()

  function handleSubmit(e) {
    e.preventDefault();
    addTask(newTask);
  }

  // For fetching old at every render
  useEffect(() => {
    fetchData();
  }, [])

  return (
    <>
      <div className="nav">
        <h1>Task Manager</h1>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Enter your task..."
          onChange={(e) => setNewTask(e.target.value)}
          value={newTask}
        />
        <button onClick={(e) => handleSubmit(e)}>+</button>
      </div>

      <div className="allTask">
        {/* isLoading until loads all the data */}
        {isLoading ? (
          <>
            <div className="spinner-container">
              <div className="spinner"></div>
            </div>
          </>
        ) : (
          <ul>
            {tasks && tasks.map((task) => {
              return (
                <li
                  key={task.id}
                  onClick={() => {
                    toggleTask(task.id);
                  }}
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.title}{" "}
                  <RiDeleteBin6Line
                    className="delete"
                    onClick={() => {
                      deleteTask(task.id);
                    }}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

export default App;
