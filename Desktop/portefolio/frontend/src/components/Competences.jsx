import { useState } from "react";

// Composant qui affiche mes compétences avec des filtres
function Competences() {
  // je garde en mémoire la catégorie sélectionnée
  const [categorieActive, setCategorieActive] = useState("Tout");

  // je garde en mémoire l'id de la carte ouverte au clic
  const [carteOuverte, setCarteOuverte] = useState(null);

  // liste de mes compétences et outils
  const mesCompetences = [
    {
      id: 1,
      nom: "HTML / CSS",
      categorie: "Frontend",
      icone: "bi bi-code-slash",
      couleurBadge: "badge-rose",
      description: "Structure et style des pages web",
      details: [
        "Sémantique HTML5 et accessibilité",
        "Mise en page moderne (Flexbox, Grid)",
        "Design responsive et animations CSS",
      ],
    },
    {
      id: 2,
      nom: "JavaScript",
      categorie: "Frontend",
      icone: "bi bi-filetype-js",
      couleurBadge: "badge-jaune",
      description: "Logique et interactivité côté client",
      details: [
        "Manipulation du DOM et gestion d'événements",
        "Logique algorithmique et ES6+",
        "Appels API et gestion asynchrone",
      ],
    },
    {
      id: 3,
      nom: "React",
      categorie: "Frontend",
      icone: "bi bi-cpu",
      couleurBadge: "badge-bleu",
      description: "Interfaces dynamiques et composants",
      details: [
        "Découpage en composants réutilisables",
        "Gestion de l'état avec useState et props",
        "Rendu conditionnel et listes dynamiques",
      ],
    },
    {
      id: 4,
      nom: "Node.js",
      categorie: "Backend & BDD",
      icone: "bi bi-server",
      couleurBadge: "badge-vert",
      description: "Développement côté serveur",
      details: [
        "Création d'API et gestion des routes",
        "Logique serveur et sécurité des requêtes",
        "Connexion et manipulation de bases de données",
      ],
    },
    {
      id: 5,
      nom: "Fondamentaux & SOC",
      categorie: "Cybersécurité",
      icone: "bi bi-shield-lock",
      couleurBadge: "badge-violet",
      description: "Triade CIA, Red Team et cycle défensif Blue Team",
      details: [
        "Triade CIA : Confidentialité, Intégrité, Disponibilité",
        "Offensive (Red Team / Pentest) : recherche de failles autorisée",
        "Defensive (Blue Team / SOC) : Prevention, Detection, Mitigation, Analysis, Response",
      ],
    },
    {
      id: 6,
      nom: "Cryptographie",
      categorie: "Cybersécurité",
      icone: "bi bi-key",
      couleurBadge: "badge-violet",
      description: "Chiffrement symétrique, asymétrique et HTTPS",
      details: [
        "Bases : Plaintext, Ciphertext, Key et Algorithm",
        "Symétrique (AES, Caesar) et problème de distribution de clé",
        "Asymétrique (Public / Private Key) et approche hybride HTTPS",
        "Défense en profondeur : gestion des clés, mises à jour et monitoring",
      ],
    },
    {
      id: 7,
      nom: "Réseau & Ports",
      categorie: "Cybersécurité",
      icone: "bi bi-hdd-network",
      couleurBadge: "badge-gris",
      description: "Modèle OSI, protocoles TCP/UDP et ports usuels",
      details: [
        "Diagnostic réseau : ping (ICMP), IPv4, passerelle, DNS, DHCP, MAC",
        "Ports standards : 21 (FTP), 22 (SSH), 80 (HTTP), 443 (HTTPS)",
        "Ports Windows : 445 (SMB) et 3389 (RDP), notation IP:PORT",
      ],
    },
    {
      id: 8,
      nom: "Administration Windows",
      categorie: "Cybersécurité",
      icone: "bi bi-windows",
      couleurBadge: "badge-gris",
      description: "Commandes cmd.exe, audit système et réseau",
      details: [
        "Fichiers : cd, dir (/a, /s), type, cls",
        "Système : whoami, hostname, systeminfo, msconfig",
        "Réseau & comptes : ipconfig /all, ping, netstat (-a, -b, -n, -o), net",
      ],
    },
    {
      id: 9,
      nom: "Linux & Journaux Logs",
      categorie: "Cybersécurité",
      icone: "bi bi-terminal",
      couleurBadge: "badge-gris",
      description: "Administration Linux, services et analyse /var/log",
      details: [
        "Audit & paquets : ls, cat, whoami, su, history, apt, man pages",
        "Transferts & accès : ssh, scp, wget, serveur HTTP Python (port 8000)",
        "Processus & services : ps (PID), systemctl, tâches cron / crontab",
        "Analyse /var/log & rotation : Apache2, fail2ban, UFW, logs Auth/sudo",
      ],
    },
  ];

  // liste des boutons de filtre
  const categories = ["Tout", "Frontend", "Backend & BDD", "Cybersécurité"];

  // je filtre les compétences selon le bouton cliqué
  const competencesFiltrees =
    categorieActive === "Tout"
      ? mesCompetences
      : mesCompetences.filter((item) => item.categorie === categorieActive);

  // j'ouvre la carte cliquée ou je la referme si elle est déjà ouverte
  const basculerCarte = (id) => {
    setCarteOuverte(carteOuverte === id ? null : id);
  };

  return (
    <section id="competences">
      {/* En-tête de la section */}
      <div className="competences-intro">
        <span>02 / COMPÉTENCES</span>
        <h2>Mes compétences & outils</h2>
      </div>

      {/* Boutons pour filtrer par catégorie */}
      <div className="filtres-competences">
        {categories.map((categorie) => (
          <button
            key={categorie}
            type="button"
            className={
              categorieActive === categorie
                ? "btn-filtre actif"
                : "btn-filtre"
            }
            onClick={() => setCategorieActive(categorie)}
          >
            {categorie}
          </button>
        ))}
      </div>

      {/* Grille des cartes de compétences */}
      <div className="grille-competences">
        {competencesFiltrees.map((competence) => {
          const estOuverte = carteOuverte === competence.id;

          return (
            <div
              key={competence.id}
              className={
                estOuverte ? "carte-competence ouverte" : "carte-competence"
              }
              onClick={() => basculerCarte(competence.id)}
            >
              <div className={`icone-competence ${competence.couleurBadge}`}>
                <i className={competence.icone}></i>
              </div>

              <h3>{competence.nom}</h3>
              <p>{competence.description}</p>

              {/* liste détaillée affichée uniquement au clic */}
              {estOuverte && (
                <ul className="liste-details-competence">
                  {competence.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Competences;