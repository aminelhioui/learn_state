import { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    // L'état centralise les donnees du profil et le declencheur d'affichage
    this.state = {
      person: {
        fullName: 'Mohamed Amine Lhioui',
        bio: "Je suis Consultant Digital Senior, passionné par la transformation numérique et l’innovation. Fort de plusieurs années d’expérience dans le domaine du digital, j’accompagne les entreprises dans la définition et la mise en œuvre de stratégies adaptées à leurs objectifs. Mon rôle consiste à analyser leurs besoins, optimiser leur présence en ligne et piloter des projets visant à améliorer leur performance et leur visibilité. Rigoureux, curieux et orienté résultats, j’aime relever les défis liés à la digitalisation tout en travaillant en étroite collaboration avec les équipes pour assurer la réussite des projets.",
        imgSrc: process.env.PUBLIC_URL + '/images/amine.jpg',
        profession: 'Consultant Digital Senior'
      },
      show: false,
      elapsedSeconds: 0
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    // Le minuteur suit le temps ecoule depuis le montage du composant
    this.timerId = setInterval(() => {
      this.setState(prevState => ({ elapsedSeconds: prevState.elapsedSeconds + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  toggleShow() {
    // Cette methode gere le basculement de l'affichage du profil
    this.setState(prevState => ({ show: !prevState.show }));
  }

  render() {
    const { person, show, elapsedSeconds } = this.state;

    return (
      <div className="app-shell">
        <header className="navbar">
          <div className="navbar__brand">Mon Profil Pro</div>
          <nav className="navbar__links">
            <a href="#profil" className="navbar__link">Profil</a>
            <a href="#expertise" className="navbar__link">Expertise</a>
            <a href="#contact" className="navbar__link">Contact</a>
          </nav>
        </header>

        <main className="content" id="profil">
          <section className="hero">
            <div className="hero__text">
              <h1>Bienvenue sur mon espace professionnel</h1>
              <p>
                Cliquez sur le bouton ci-dessous pour decouvrir le profil detaille et suivre le temps pendant lequel la page reste ouverte.
              </p>
              <button className="hero__button" onClick={this.toggleShow}>
                {show ? 'Masquer le profil' : 'Afficher le profil'}
              </button>
              <p className="hero__timer">
                Temps écoule depuis le montage : <strong>{elapsedSeconds}</strong> seconde{elapsedSeconds > 1 ? 's' : ''}
              </p>
            </div>
          </section>

          {show && (
            <section className="profile-card" aria-live="polite">
              <div className="profile-card__avatar">
                <img src={person.imgSrc} alt={`Portrait de ${person.fullName}`} />
              </div>
              <div className="profile-card__details">
                <h2>{person.fullName}</h2>
                <h3>{person.profession}</h3>
                <p>{person.bio}</p>
              </div>
            </section>
          )}

          <section className="expertise" id="expertise">
            <h2>Domaines d'expertise</h2>
            <p>
              Mon domaine d’expertise repose sur la stratégie digitale, la transformation numérique et la gestion de projets digitaux. J’interviens sur l’ensemble du cycle de vie des projets, depuis l’audit et l’analyse des besoins jusqu’à la mise en œuvre opérationnelle et l’optimisation des performances. Je maîtrise les leviers du marketing digital (SEO, SEA, réseaux sociaux, email marketing), ainsi que les outils d’analyse de données et de pilotage de la performance. Mon expérience m’a également permis de développer une forte compétence en accompagnement du changement, en formation des équipes et en intégration de solutions technologiques innovantes afin d’améliorer la productivité et la visibilité des entreprises dans un environnement numérique en constante évolution.
            </p>
          </section>

          <section className="contact" id="contact">
            <h2>Entrer en contact</h2>
            <p>Envoyez un message a aminelhioui5@gmail.com pour discuter de vos besoins.</p>
          </section>
        </main>

        <footer className="footer">
          <div className="footer__content">
            <p>&copy; {new Date().getFullYear()} MED Amine Consulting. Tous droits reserves.</p>
            <p>Conçu pour offrir une expérience professionnelle et claire.</p>
          </div>
        </footer>
      </div>
    );
  }
}

export default App;
