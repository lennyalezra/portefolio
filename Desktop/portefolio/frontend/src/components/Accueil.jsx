// composant qui affiche la premiere section du portfolio

function Accueil(){
    return (
        <section id="accueil">
               {/*partie gauche : presentation */}
               <div>
                <h1>LENNY <span className="etoile">✦</span><br/><em>ALEZRA</em></h1>

                <p> étudiante en developpement informatique </p>
                 <p>
                     Imaginer, concevoir, donner vie aux idées.
                     Découvrez mon univers à travers mes projets
                    et mes créations.
        </p>

          {/*partie gauche : presentation */}
          <div>
             <a href="#projets">Découvrir mes projets</a>
             <a href="#apropos">À propos de moi</a>
          </div>

            <div>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <i className="bi bi-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin"></i>
          </a>

          <a href="#contacts" aria-label="Contact">
            <i className="bi bi-envelope-fill"></i>
          </a>
        </div>
      </div>

      {/* Partie droite : ordinateur 3D */}
      <div>
        
        <img
          src="/images/pc-3d.png"
          alt="Ordinateur 3D avec du code"
        />
      </div>

      {/* Lien pour descendre vers la section suivante */}
      <a href="#apropos">Défiler pour explorer ↓</a>
    </section>
  );
}

// Rend le composant disponible dans App.jsx.
export default Accueil;
 


      