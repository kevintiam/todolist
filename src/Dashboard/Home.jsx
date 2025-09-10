import { useState } from "react";
import SideBar from "./sideBar";
import {
  initialTasks,
  formatDate,
} from "./server";

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        completed: false,
        startDate,
        endDate,
      },
    ]);
    setNewTask("");
    setStartDate("");
    setEndDate("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="flex flex-col gap-2 min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      <SideBar />
      <div>
        <main className="max-w-5xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Vos tâches du jour
            </h2>
            <p className="text-gray-600 mt-2">
              Organisez votre journée efficacement
            </p>
          </div>

          {/* Formulaire d'ajout */}
          <form
            onSubmit={addTask}
            className="bg-white p-6 rounded-xl shadow-md mb-8 space-y-4"
          >
            <label
              htmlFor="newTask"
              className="block text-sm font-medium text-gray-700"
            >
              Ajouter une nouvelle tâche
            </label>
            <div className="flex gap-4 items-center justify-center">
              <input
                type="text"
                id="newTask"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Ex: Acheter du lait..."
                className="flex-1 min-w-[200px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
              <div className="flex gap-2 items-center">
                <label htmlFor="startDate" className="text-sm text-gray-600">
                  Du :
                </label>
                <input
                  type="date"
                  id="startDate"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border border-gray-300 rounded-lg py-2 px-2"
                />
              </div>
              <div className="flex gap-2 items-center">
                <label htmlFor="endDate" className="text-sm text-gray-600">
                  Au :
                </label>
                <input
                  type="date"
                  id="endDate"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border border-gray-300 rounded-lg py-2 px-2"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
              >
                Ajouter
              </button>
            </div>
          </form>

          {/* Liste des tâches */}
          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-xl shadow">
                <p className="text-gray-500 text-lg">
                  📭 Aucune tâche pour le moment
                </p>
                <p className="text-gray-400 mt-2">
                  Commencez par en ajouter une !
                </p>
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
                          onChange={() => toggleTask(task.id)}
                          className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                        />
                        <span className="text-lg font-medium">{task.text}</span>
                      </div>
                      <div>
                        <p className=" text-gray-500">
                          📅 Du <strong>{formatDate(task.startDate)}</strong> au{" "}
                          <strong>{formatDate(task.endDate)}</strong>
                        </p>
                      </div>
                      <button
                        onClick={() => deleteTask(task.id)}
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
        </main>
      </div>
    </div>
  );
}
