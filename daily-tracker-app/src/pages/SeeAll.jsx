import React, { useEffect, useState } from "react";

export default function SeeAll() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    const list = saved ? JSON.parse(saved) : [];

    // Sort by date (newest first)
    const sorted = [...list].sort((a, b) => {
      const da = new Date(a.date);
      const db = new Date(b.date);
      return db - da;
    });

    setTasks(sorted);
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">All Entries</h1>

      {tasks.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((item) => (
            <li
              key={item.id}
              className="p-3 border rounded flex items-center gap-3"
            >
              {/* Color dot */}
              <span
                className="w-4 h-4 rounded-full inline-block"
                style={{ backgroundColor: item.color }}
              ></span>

              {/* Text + category */}
              <div className="flex-grow">
                <p className="font-medium">{item.text}</p>
                <p className="text-sm text-gray-500 capitalize">
                  {item.category} • {item.date}
                </p>
              </div>

              {/* Completed badge */}
              {item.completed && (
                <span className="text-green-600 text-sm font-bold">
                  ✓ Done
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
