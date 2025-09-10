import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Veuillez entrer un email valide.");
      return;
    }

    if (email === "tiamkevin@gmail.com" && password === "kevin") {
      alert("Connexion réussie !");
      navigate("/Home")
    } else {
      alert("Email ou mot de passe incorrect.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-8 space-y-8">
        <div className="flex overflow-hidden rounded-xl bg-blue-400 shadow">
          <a
            href="/register"
            className="flex-1 py-4 rounded-xl text-center text-2xl font-extrabold text-white bg-blue-700 hover:bg-blue-800 transition"
          >
            S'inscrire
          </a>
          <a
            href="#"
            className="flex-1 py-4 rounded-xl text-center text-2xl font-extrabold text-white bg-blue-600 cursor-not-allowed opacity-70"
          >
            Se connecter
          </a>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block font-medium text-gray-900 mb-1 text-left"
            >
              Adresse email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 outline-none"
              placeholder="exemple@domaine.com"
            />
          </div>

          {/* Mot de passe */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block font-medium text-gray-900 mb-1"
              >
                Mot de passe
              </label>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 outline-none"
            />
          </div>

          {/* Bouton de connexion */}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center cursor-pointer py-3 px-4 border border-transparent rounded-lg shadow-sm text-xl font-medium text-white bg-blue-700 hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
            >
              Se connecter
            </button>
          </div>

          <div className="flex gap-2 items-center justify-center mt-4">
            <a
              href="#"
              className=" text-indigo-600 hover:text-indigo-800"
            >
              Mot de passe oublié ?
            </a>
            <a
              href="#"
              className=" text-indigo-600 hover:text-indigo-800"
            >
              Email oublié ?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
