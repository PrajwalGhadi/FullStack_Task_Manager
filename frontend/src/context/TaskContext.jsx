import { createContext, useReducer, useContext } from "react";

const TaskContext = createContext();

// Initial State setup
const initialise = {
  tasks: [],
  isLoading: false,
  error: null,
};

// Reducer Function
const taskReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_TASKS":
      return { ...state, tasks: action.payload, loading: false };
    case "ADD_TASK":
      return { ...state, tasks: action.payload };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: action.payload,
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: action.payload,
      };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// Main Function TaskProvider
export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialise);

  async function fetchData() {
    // first dispatch
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await fetch("http://localhost:3000/api/task");

      if (!response.ok) {
        return new Error("HTTP Error!");
      }

      const data = await response.json();
      // Now  dispatch function to set the state
      dispatch({ type: "SET_TASKS", payload: data.task });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
    }
  }

  async function addTask(title) {
    try {
      const response = await fetch("http://localhost:3000/api/task", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) {
        return new Error("HTTP SET_ERROR!!, Status: ", response.ok);
      }

      const data = await response.json();

      dispatch({ type: "ADD_TASK", payload: data.allTask });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
    }
  }

  async function toggleTask(id) {
    try {
      const response = await fetch(`http://localhost:3000/api/task/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
      });

      if (!response.ok) {
        return new Error("HTTP Error!, Status: ", response.ok);
      }

      const data = await response.json();
      dispatch({ type: "UPDATE_TASK", payload: data.task });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`http://localhost:3000/api/task/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        return new Error("HTTP SET_ERROR!, STATUS: ", response.ok);
      }

      const data = await response.json();

      dispatch({ type: "DELETE_TASK", payload: data.task });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
    }
  }

  return (
    <TaskContext.Provider
      value={{ ...state, fetchData, addTask, toggleTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

// Custom hook
export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTask must be used within TaskProvider");
  }
  return context;
};
