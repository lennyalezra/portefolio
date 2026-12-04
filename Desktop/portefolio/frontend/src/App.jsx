
/*
  IMPORTATION DES COMPOSANTS

  En React, on peut découper notre site en plusieurs
  parties appelées "composants".

  Chaque composant est enregistré dans un fichier JSX.
  import permet de récupérer ces composants.
*/

import Header from "./components/Header";
import Accueil from "./components/Accueil";
import Apropos from "./components/Apropos";

/*
  IMPORTATION DU CSS

  On utilise notre fichier style.css pour retrouver
  les couleurs, les animations et la mise en page
  de notre ancien portfolio.
*/

import "./style.css";
import Competences from "./components/Competences";

/*
  COMPOSANT PRINCIPAL APP

  App est une fonction JavaScript qui représente
  notre application React.

  return permet de définir ce qui sera affiché
  dans le navigateur.

  Le code entre parenthèses est du JSX :
  il ressemble au HTML, mais il est utilisé par React.
*/

function App() {
  return (
    <>
      {/* Affichage du menu de navigation */}
      <Header />

      <main>
        <Accueil />
        <Apropos />
        <Competences />
      </main>
    </>
  );
}

/*
  EXPORTATION

  export default permet d'utiliser le composant App
  dans un autre fichier, notamment main.jsx.
*/

export default App;
