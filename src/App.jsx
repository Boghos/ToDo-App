import { useState } from "react";
import "./App.css";

function App() {
  const [toDoList, setToDoList] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  return (
    <div className="App">
      <div className="addTask">
        <input onChange={handleChange} />
        <button>Add Task</button>
      </div>
      <div className="list"></div>
    </div>
  );
}

export default App;
