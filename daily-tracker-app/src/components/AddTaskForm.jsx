import React, { useState } from "react";

export default function AddTaskForm({ addTask }) {
  const [taskText, setTaskText] = useState("");
  const [category, setCategory] = useState("habit");
  const [color, setColor] = useState("red");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    addTask(taskText, category, color);
    setTaskText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mb-4 items-center">
      {/* Task text input */}
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter habit/task/todo"
        className="flex-grow border p-2 rounded"
      />

      {/* Category dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="habit">Habit</option>
        <option value="task">Task</option>
        <option value="todo">To-Do</option>
      </select>

      {/* Color dropdown */}
      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="red">🔴 Red</option>
        <option value="orange">🟠 Orange</option>
        <option value="green">🟢 Green</option>
      </select>

      {/* Submit button */}
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
}
