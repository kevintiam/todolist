

// Liste initiale des tâches
const initialTasks = [
  {
    id: 1,
    text: "Terminer le projet React",
    completed: false,
    startDate: "",
    endDate: "",
    category: "Travail",
  },
  {
    id: 2,
    text: "Répondre aux emails",
    completed: true,
    startDate: "",
    endDate: "",
    category: "Travail",
  },
  {
    id: 3,
    text: "Préparer la présentation",
    completed: false,
    startDate: "",
    endDate: "",
    category: "Études",
  },
];

// Fonction pour formater une date en français
const formatDate = (dateStr) => {
  if (!dateStr) return "?";
  return new Date(dateStr).toLocaleDateString("fr-FR");
};

// Fonction pour vérifier si une date est aujourd'hui
const isToday = (dateStr) => {
  const today = new Date().toISOString().split("T")[0];
  return dateStr === today;
};

// Fonction pour savoir si une date est dans le futur
const isUpcoming = (dateStr) => {
  if (!dateStr) return false;
  const today = new Date().toISOString().split("T")[0];
  return dateStr > today;
};

// Fonction pour savoir si une date est dans le passé
const isPast = (dateStr) => {
  if (!dateStr) return false;
  const today = new Date().toISOString().split("T")[0];
  return dateStr < today;
};

// Exporter tout
export { initialTasks, formatDate, isToday, isUpcoming, isPast };