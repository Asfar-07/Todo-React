import React, { useState } from "react";
import "./Todo.css";

export default function TodoApp() {
  const [task, setTask] = useState([]);
  const [newtask, setNewTask] = useState();
  const [newdes, setNewDes] = useState();

  function upTO(index) {
    if (index > 0) {
      const update = [...task];
      [update[index], update[index - 1]] = [update[index - 1], update[index]];
      setTask(update);
    }
  }
  function downTO(index) {
    if (index < task.length - 1) {
      const update = [...task];
      [update[index], update[index + 1]] = [update[index + 1], update[index]];
      setTask(update);
    }
  }

  return (
    <div className="Todo">
      <h2>Todo-List</h2>
      <input
        type="text"
        value={newtask}
        placeholder="Enter New Task.."
        onChange={(e) => {
          setNewTask(e.target.value);
        }}
      />
      <textarea
        value={newdes}
        placeholder="Discription"
        onChange={(e) => {
          setNewDes(e.target.value);
        }}
      />
      <button
        onClick={() => {
          setTask((t) => [...t, { task: newtask, description: newdes }]);
          setNewTask("");
          setNewDes("");
        }}
      >
        Add Task
      </button>
      {task.length !== 0 ? (
        <ol>
          {task.map((task, index) => (
            <li key={index} title={task.description}>
              <span>{task.task}</span>
              <div className="li-buttons">
                <button
                  onClick={() => {
                    upTO(index);
                  }}
                >
                  👆
                </button>
                <button
                  onClick={() => {
                    downTO(index);
                  }}
                >
                  👇
                </button>
                <button
                  onClick={() => {
                    setTask((t) => t.filter((_, i) => i !== index));
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="no-data">
          NO TASKS FOUND
        </div>
      )}
    </div>
  );
}
