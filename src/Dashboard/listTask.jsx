import { useState } from "react";
import { initialTasks, formatDate } from "./server"; 

export default function ListTasks({ onToggle, onDelete }) {
  const [tasks] = useState(initialTasks); 

  return (
    <div className="space-y-4">
      {tasks.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-xl shadow">
          <p className="text-gray-500 text-lg">
            📭 Aucune tâche pour le moment
          </p>
          <p className="text-gray-400 mt-2">Commencez par en ajouter une !</p>
        </div>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className={`p-5 rounded-xl shadow-sm border transition-all ${
              task.completed
                ? "bg-green-50 border-green-200 text-green-800 line-through"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                  <span className="text-lg font-medium">{task.text}</span>
                </div>
                <div>
                  <p className="text-gray-500">
                    📅 Du <strong>{formatDate(task.startDate)}</strong> au{" "}
                    <strong>{formatDate(task.endDate)}</strong>
                  </p>
                </div>
                <button
                  onClick={() => onDelete(task.id)}
                  className="text-red-500 hover:text-red-700 font-medium px-3 py-1 rounded hover:bg-red-50 transition"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}