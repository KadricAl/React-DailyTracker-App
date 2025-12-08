import React from "react";

export default function DailyTasks({ tasks, toggleTask }) {
  const categories = ["habit", "task", "todo"];

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Today's Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat} className="p-2 border rounded">
            <h3 className="text-lg font-bold capitalize mb-2">{cat}s</h3>
            {tasks.filter((t) => t.category === cat).length === 0 ? (
              <p className="text-gray-500">No {cat}s yet</p>
            ) : (
              <ul className="space-y-2">
                {tasks
                  .filter((t) => t.category === cat)
                  .map((task) => (
                    <li
                      key={task.id}
                      className={`flex items-center justify-between p-2 border rounded cursor-pointer ${
                        task.completed ? "line-through text-gray-500" : ""
                      }`}
                      style={{ borderLeft: `6px solid ${task.color}` }}
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.text}
                    </li>
                  ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
