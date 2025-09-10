import { UserIcon, ClipboardDocumentIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SideBar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const Deconnexxion = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <aside className="bg-white shadow-sm border-r border-gray-200">
      <div className="flex justify-between px-6 py-4">
        <h2 className="text-3xl font-bold text-indigo-700 flex items-center gap-2">
          <ClipboardDocumentIcon className="w-6 h-6 text-indigo-600" />
          TaskManager
        </h2>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center cursor-pointer gap-3 focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
              <UserIcon className="w-6 h-6 text-indigo-600" />
            </div>
            <span className="text-gray-800 font-medium">Kevin Tiam</span>
          </button>


          {menuOpen && (
            <ul
              className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-10"
              onClick={(e) => e.stopPropagation()} 
            >
              <li className="px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer transition">
                Paramètres
              </li>
              <li>
                <button
                  onClick={(e) => {
                    Deconnexxion(e);
                    setMenuOpen(false); 
                  }}
                  className="w-full px-4 cursor-pointer py-2 text-red-600 hover:text-red-800 hover:bg-red-50 font-medium transition"
                >
                  Déconnexion
                </button>
              </li>
            </ul>
          )}

          {menuOpen && (
            <div
              className="fixed inset-0 z-0"
              onClick={() => setMenuOpen(false)}
            ></div>
          )}
        </div>
      </div>
    </aside>
  );
}