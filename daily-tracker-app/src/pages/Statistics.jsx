import React, { useEffect, useState } from "react";

export default function Statistics() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    setTasks(saved ? JSON.parse(saved) : []);
  }, []);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const habits = tasks.filter((t) => t.category === "habit").length;
  const tasksCount = tasks.filter((t) => t.category === "task").length;
  const todos = tasks.filter((t) => t.category === "todo").length;

  const habitCompleted = tasks.filter(
    (t) => t.category === "habit" && t.completed
  ).length;

  const taskCompleted = tasks.filter(
    (t) => t.category === "task" && t.completed
  ).length;

  const todoCompleted = tasks.filter(
    (t) => t.category === "todo" && t.completed
  ).length;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Statistics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded text-center">
          <h2 className="text-xl font-bold">Total</h2>
          <p className="text-3xl">{total}</p>
        </div>

        <div className="p-4 border rounded text-center">
          <h2 className="text-xl font-bold">Completed</h2>
          <p className="text-3xl">{completed}</p>
        </div>

        <div className="p-4 border rounded text-center">
          <h2 className="text-xl font-bold">Pending</h2>
          <p className="text-3xl">{pending}</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">By Category</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* HABITS */}
        <div className="p-4 border rounded">
          <h3 className="text-lg font-bold mb-2">Habits</h3>
          <p>Total: {habits}</p>
          <p>Completed: {habitCompleted}</p>
        </div>

        {/* TASKS */}
        <div className="p-4 border rounded">
          <h3 className="text-lg font-bold mb-2">Tasks</h3>
          <p>Total: {tasksCount}</p>
          <p>Completed: {taskCompleted}</p>
        </div>

        {/* TODOS */}
        <div className="p-4 border rounded">
          <h3 className="text-lg font-bold mb-2">To-Dos</h3>
          <p>Total: {todos}</p>
          <p>Completed: {todoCompleted}</p>
        </div>
      </div>
    </div>
  );
}
