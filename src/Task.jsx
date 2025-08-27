import React from "react";

const Task = ({ taskName, id, completed, deleteTask, completedTask }) => {
  return (
    <div className={`task ${completed ? "completed" : ""}`}>
      <h1>{taskName}</h1>
      <button onClick={() => deleteTask(id)}> X </button>
      <button onClick={() => completedTask(id)}> Complete </button>
    </div>
  );
};

export default Task;
