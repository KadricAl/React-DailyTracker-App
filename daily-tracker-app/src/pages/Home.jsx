import React, { useState, useEffect } from "react";
import AddTaskForm from "../components/AddTaskForm";
import DailyTasks from "../components/DailyTasks";
import RecentEntries from "../components/RecentEntries";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskText, category, color) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      category,
      color,
      completed: false,
      date: new Date().toLocaleDateString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Daily Habits & Tasks</h1>

      <AddTaskForm addTask={addTask} />

      <DailyTasks tasks={tasks} toggleTask={toggleTask} />

      <RecentEntries tasks={tasks} />
    </div>
  );
}
