import React from "react";
import { useNavigate } from "react-router-dom";

export default function RecentEntries({ tasks }) {
  
  const navigate = useNavigate();
  const recent = tasks.slice(0, 10);


  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Last 10 Entries</h2>
      <ul className="space-y-1">
        {recent.map((task) => (
          <li key={task.id} className="text-sm">
            <span style={{ color: task.color }}>
              ●
            </span>{" "}
            [{task.category}] {task.text} – {task.date}
          </li>
        ))}
      </ul>
      <div className="flex gap-2 mt-3">
        <button
          className="bg-green-500 text-white px-3 py-1 rounded"
          onClick={() => navigate("/stats")}
        >
          Statistics
        </button>

        <button
          className="bg-gray-500 text-white px-3 py-1 rounded"
          onClick={() => navigate("/all")}
        >
          See All
        </button>
      </div>
    </div>
  );
}
