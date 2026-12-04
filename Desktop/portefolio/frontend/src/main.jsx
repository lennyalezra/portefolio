
/*
  On importe React et createRoot.

  createRoot permet de connecter React à notre page HTML.
*/
import React from "react";
import { createRoot } from "react-dom/client";

// On importe notre composant principal App.
import App from "./App.jsx";

/*
  On cherche la div qui possède l'identifiant "root"
  dans index.html.

  React va afficher notre application à cet endroit.
*/
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
