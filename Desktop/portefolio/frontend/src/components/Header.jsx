/* le header represente le menu du portefolio */

function Header (){
    // return indique ce que react doit affichier a l ecran
    return (
        <header>
            {/*logo du portfolio*/}
            <span> LA </span>

            {/*menu de navigation*/}

        <nav>
            <ul>
                <li><a href="#accueil">accueil</a></li>
                <li><a href="#apropos">À propos</a></li>
                <li><a href="#competences">Compétences</a></li>
                <li><a href="#projets">Projets</a></li>
                <li><a href="#contacts">Contacts</a></li>
            </ul>
        </nav>

         {/*button visuel du mode sombre */}

         <button type="button" aria-label="activer le mode sombre"> ☾ </button>

    </header>
    );
}

/* export default permet d utiliser ce composant
dans un autre fichier, notamment app.jsx */

export default Header;