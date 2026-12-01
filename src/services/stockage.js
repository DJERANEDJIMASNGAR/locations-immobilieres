const CLE = "locations-immobilieres-donnees";
const COLLECTIONS = ["proprietaires", "logements", "visites", "locations"];

// Charge un fichier JSON avec Fetch
async function chargerFichier(nom) {
  let reponse;

  try {
    reponse = await fetch(`${import.meta.env.BASE_URL}data/${nom}.json`);
  } catch {
    throw new Error("Erreur réseau : vérifiez votre connexion.");
  }

  if (!reponse.ok) {
    throw new Error(`Impossible de charger ${nom} (code ${reponse.status}).`);
  }

  try {
    return await reponse.json();
  } catch {
    throw new Error(`Le fichier ${nom}.json est illisible.`);
  }
}

// Lit les données déjà sauvegardées dans le navigateur
function lireSauvegarde() {
  try {
    const donnees = JSON.parse(localStorage.getItem(CLE));
    const complet = COLLECTIONS.every((nom) => Array.isArray(donnees?.[nom]));
    return complet ? donnees : null;
  } catch {
    return null;
  }
}

// Utilise la sauvegarde si elle existe, sinon les fichiers JSON
export async function chargerDonnees() {
  const sauvegarde = lireSauvegarde();
  if (sauvegarde) return sauvegarde;

  const listes = await Promise.all(COLLECTIONS.map(chargerFichier));

  return Object.fromEntries(
    COLLECTIONS.map((nom, index) => [nom, listes[index]])
  );
}

// Enregistre les modifications
export function sauvegarderDonnees(donnees) {
  try {
    localStorage.setItem(CLE, JSON.stringify(donnees));
    return true;
  } catch {
    return false;
  }
}

// Efface la sauvegarde pour revenir aux données de départ
export function effacerSauvegarde() {
  localStorage.removeItem(CLE);
}