import { useState } from "react";

export default function Register() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Veuillez entrer un email valide.");
      return;
    }
    alert(`Inscription réussie pour ${prenom} ${nom} !`);
    console.log("Nom complet:", `${prenom} ${nom}`);
    console.log("Email:", email);
    console.log("Mot de passe:", password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-8 space-y-8">
        <div className="flex overflow-hidden rounded-xl bg-blue-400 shadow">
          <a
            href="#"
            className="flex-1 py-4 text-center text-2xl font-extrabold rounded-xl text-white bg-blue-600 cursor-not-allowed opacity-70"
          >
            S'inscrire
          </a>
          <a
            href="/login"
            className="flex-1 py-4 text-center text-2xl rounded-xl font-extrabold text-white bg-blue-700 hover:bg-blue-800 transition"
          >
            Se connecter
          </a>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex gap-6">
            {/* Input Nom */}
            <div className="flex-1">
              <label
                htmlFor="nom"
                className="block font-medium text-gray-900 mb-1 text-left"
              >
                Nom :
              </label>
              <input
                type="text"
                name="nom"
                id="nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                required
                placeholder="Dupont"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 outline-none"
              />
            </div>

            {/* Input Prénom */}
            <div className="flex-1">
              <label
                htmlFor="prenom"
                className="block font-medium text-gray-900 mb-1 text-left"
              >
                Prénom :
              </label>
              <input
                type="text"
                name="prenom"
                id="prenom"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                required
                placeholder="Alex"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 outline-none"
              />
            </div>
          </div>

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

          {/* Mot de passe + Confirmation */}
          <div className="flex flex-col sm:flex-row gap-6 w-full">
            <div className="flex-1">
              <label
                htmlFor="password"
                className="block font-medium text-gray-900 mb-1 text-left"
              >
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 outline-none"
              />
            </div>

            <div className="flex-1">
              <label
                htmlFor="confirmPassword"
                className="block font-medium text-gray-900 mb-1 text-left"
              >
                Vérifier mot de passe
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)} // ✅ Ajouté
                autoComplete="new-password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 outline-none"
              />
            </div>
          </div>

          {/* Bouton d'inscription */}
          <div>
            <button
              type="submit"
              className="w-full flex cursor-pointer justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-xl font-medium text-white bg-blue-700 hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
            >
              Créer un compte
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
