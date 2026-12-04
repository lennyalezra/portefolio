
// Composant qui présente mon profil et mon parcours.
function Apropos() {
  return (
    <section id="apropos">

      {/* Introduction de la section */}
      <div className="apropos-intro">
        <span>01 / À PROPOS</span>

        <h2>
          Derrière le code, une passion pour la création ✦
        </h2>

        <p>
          Étudiante en informatique · Future spécialiste
          en cybersécurité
        </p>
      </div>

      {/* Conteneur des deux cartes principales */}
      <div className="apropos-cartes">

        {/* Carte de présentation */}
        <div className="carte-presentation">
          <img
            src="/images/photo.png"
            alt="Photo de Lenny Alezra"
          />

          <div>
            <h3>
              <i className="bi bi-person"></i> Qui suis-je ?
            </h3>

            <p>
              Je m'appelle <strong>Lenny Alezra</strong> et je suis
              étudiante en première année d'informatique.
              Curieuse, créative et passionnée par les nouvelles
              technologies, j'aime apprendre, comprendre le
              fonctionnement des systèmes informatiques et
              développer de nouvelles compétences.
            </p>
          </div>
        </div>

        {/* Carte de mon objectif professionnel */}
        <div className="carte-objectif">
          <h3>
            <i className="bi bi-shield-check"></i> Mon objectif
          </h3>

          <p>
            Me spécialiser dans la <strong>cybersécurité</strong>,
            un domaine qui m'intéresse particulièrement pour
            ses enjeux de protection des données, de sécurité
            des systèmes et ses défis techniques.
          </p>
        </div>
      </div>

      {/* Carte présentant les étapes de mon parcours */}
      <div className="carte-parcours">
        <h3>
          <i className="bi bi-book"></i> Mon parcours
        </h3>

        <div className="etapes-parcours">
          <div>
            <span>01</span>
            <p>Première année d'informatique</p>
          </div>

          <div>
            <span>02</span>
            <p>Découverte du développement web</p>
          </div>

          <div>
            <span>03</span>
            <p>Objectif : cybersécurité</p>
          </div>
        </div>
      </div>

      {/*
        Le CV n'est pas encore ajouté.
        On remplacera ce lien par le chemin du PDF
        lorsque le document sera prêt.
      */}
     <a
  href="/cv-lenny.pdf"
  download="cv-lenny.png"
  className="btn-cv"
>
  <i className="bi bi-download"></i>
  Télécharger mon CV
</a>

      {/* 
  Lien permettant de descendre vers
  la prochaine section du portfolio.
*/}
<a href="#competences" className="defiler-section">
  Défiler pour explorer ↓
</a>
    </section>
  );
}

export default Apropos;
