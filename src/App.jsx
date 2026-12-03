import { useEffect, useRef, useState } from 'react';

// Pour que le bouton marche sans toucher au code : dans GitHub > Releases, publiez une release
// et ajoutez-y l'APK sous le nom « litora.apk ». Ce lien pointe toujours vers la dernière version.
const APK_URL = 'https://github.com/BlessPrimeNexus/litora-react-site/releases/latest/download/litora.apk';
const CONTACT = 'contact.nexoralabss@gmail.com';

const TICKER = ['Lire', 'Écrire', 'Partager', 'Hors ligne', 'Gratuit', 'Sans publicité', 'Chapitre par chapitre', 'Suivre ses auteurs'];

const WHY = [
  { icon: 'book', title: 'Lire comme dans un vrai livre', text: 'Mise en page soignée, tournage de page, et lecture hors ligne quand le réseau manque.' },
  { icon: 'pen', title: 'Publier sans passer par un éditeur', text: 'Écrivez chapitre par chapitre. Vous gardez vos droits, et vos lecteurs vous suivent directement.' },
  { icon: 'users', title: 'Une vraie communauté', text: 'Suivez vos auteurs préférés, commentez, réagissez, et ne manquez aucune nouveauté.' },
  { icon: 'shield', title: 'Gratuite, sans publicité', text: 'Aucune pub, pas de revente de vos données. Vous lisez, point.' },
];

const FOR_READERS = [
  'Une bibliothèque qui se tient à jour toute seule',
  'Une progression sauvegardée sur tous vos appareils',
  'Des livres à télécharger et à lire partout',
];

const FOR_AUTHORS = [
  'Vos chapitres publiés en quelques secondes',
  'Un tableau de bord avec lectures et réactions',
  'Une audience qui revient pour la suite',
];

const SHOTS = [
  { src: '/captures/accueil.jpg', caption: 'Accueil : recherche, genres et reprise de lecture.' },
  { src: '/captures/decouvrir.jpg', caption: 'Découvrir : genres, populaires et nouveautés.' },
  { src: '/captures/profil-app.jpg', caption: 'Profil : rôles auteur et lecteur, abonnés et abonnements.' },
  { src: '/captures/espace-auteur.jpg', caption: 'Espace auteur : livres, publications, lectures et collections.' },
  { src: '/captures/fonctionnalites.jpg', caption: 'Lire, publier, découvrir, échanger et suivre.' },
];

const LINKS = [
  ['Contact', `mailto:${CONTACT}`],
  ['WhatsApp', 'https://wa.me/243822993775'],
  ['Instagram', 'https://www.instagram.com/justmeblessingdev11'],
  ['Facebook', 'https://www.facebook.com/justmeblessingdev11'],
  ['Telegram', 'https://t.me/justmeblessingdev'],
  ['YouTube', 'https://youtube.com/@blessprime_nexora'],
];

const PATHS = {
  book: <><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" /></>,
  pen: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>,
  users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.9" /><path d="M16 3.1a4 4 0 0 1 0 7.8" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></>,
  left: <path d="M15 18l-6-6 6-6" />,
  right: <path d="M9 18l6-6-6-6" />,
};

function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

// Astérisque animé, comme sur le portfolio Bless.
function Sparkle({ className = '', size = 22 }) {
  return (
    <svg className={`sparkle ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
    </svg>
  );
}

function useRoute() {
  const read = () => (window.location.hash === '#/legal' ? 'legal' : 'home');
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => {
      setRoute(read());
      if (window.location.hash === '#/legal' || window.location.hash === '#/' || window.location.hash === '') window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#/" aria-label="LITORA">
        <img src="/litora-icon.png" alt="" width="34" height="34" />
        <span>LITORA</span>
      </a>
      <a className="btn btn-amber btn-sm" href={APK_URL}>Télécharger</a>
    </header>
  );
}

function HeroDevice() {
  return (
    <div className="hero-art" aria-hidden="false">
      <Sparkle className="spark twinkle" size={26} />
      <div className="device">
        <img src="/captures/accueil.jpg" alt="Écran d'accueil de LITORA avec la recherche, les genres et la reprise de lecture" width="540" height="1200" />
      </div>
      <span className="float float-top"><Icon name="book" size={15} />Disponible hors ligne</span>
      <div className="resume">
        <small>Reprendre la lecture</small>
        <strong>Le carnet de Mama Esther</strong>
        <div className="bar"><span /></div>
        <p className="pct">67 %</p>
      </div>
    </div>
  );
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-text">
          <span className="chip"><i />Gratuit sur Android</span>
          <h1>
            Lisez.<br />Écrivez.<br /><em>Partagez.</em>
          </h1>
          <p className="lead">
            La bibliothèque sociale, dans votre poche. Lisez hors ligne, publiez chapitre par chapitre et suivez vos auteurs préférés.
          </p>
          <div className="cta">
            <a className="btn btn-amber" href={APK_URL}>
              <Icon name="download" size={20} /> Télécharger pour Android
            </a>
            <a className="btn btn-outline" href="#apercu">Voir l'application</a>
          </div>
          <p className="note">Android 5.0 et plus</p>
          <dl className="stats">
            <div><dt>Publicité</dt><dd>Aucune</dd></div>
            <div><dt>Prix</dt><dd>Gratuit</dd></div>
            <div><dt>Lecture</dt><dd>Hors ligne</dd></div>
          </dl>
        </div>
        <div className="hero-visual">
          <HeroDevice />
        </div>
      </section>

      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker">
          <div className="ticker-track">
            {[...TICKER, ...TICKER].map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>
        </div>
      </div>

      <WhyLitora />
      <Gallery />
      <Creator />

      <section id="telecharger" className="band">
        <img src="/litora-icon.png" alt="Icône de LITORA" width="76" height="76" />
        <div className="band-text">
          <h2>Prêt à lire ?</h2>
          <p>Téléchargez LITORA, c'est gratuit.</p>
        </div>
        <a className="btn btn-amber" href={APK_URL}>
          <Icon name="download" size={20} /> Télécharger
        </a>
      </section>
    </main>
  );
}

function WhyLitora() {
  return (
    <section className="why" aria-label="Pourquoi LITORA">
      <div className="why-intro reveal">
        <h2>Une seule application pour lire, écrire et rencontrer.</h2>
        <p>Mayelia a conçu LITORA pour que lire et publier restent simples, sans intermédiaire et sans publicité.</p>
      </div>
      <div className="why-grid">
        {WHY.map((w) => (
          <article className="why-card reveal" key={w.title}>
            <span className="why-ico"><Icon name={w.icon} size={22} /></span>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </article>
        ))}
      </div>
      <div className="audiences">
        <article className="aud reveal">
          <h3>Pour les lecteurs</h3>
          <ul>{FOR_READERS.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
        <article className="aud aud-dark reveal">
          <h3>Pour les auteurs</h3>
          <ul>{FOR_AUTHORS.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
      </div>
    </section>
  );
}

function Gallery() {
  const track = useRef(null);
  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const step = (el.firstElementChild?.offsetWidth ?? 260) + 24;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  return (
    <section className="gallery" id="apercu" aria-label="Aperçu de l'application">
      <div className="gallery-head reveal">
        <div>
          <p className="kicker">Dans l'application</p>
          <h2>Voici ce que vous verrez.</h2>
        </div>
        <div className="gallery-nav">
          <button type="button" className="round" onClick={() => go(-1)} aria-label="Image précédente"><Icon name="left" size={18} /></button>
          <button type="button" className="round" onClick={() => go(1)} aria-label="Image suivante"><Icon name="right" size={18} /></button>
        </div>
      </div>
      <div className="track" ref={track}>
        {SHOTS.map((s) => (
          <figure className="shot" key={s.src}>
            <div className="shot-frame">
              <img src={s.src} alt={s.caption} width="540" height="1200" loading="lazy" />
            </div>
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Creator() {
  return (
    <section className="creator reveal" aria-label="Mayelia">
      <img src="/mayelia-logo.png" alt="Logo Mayelia" width="64" height="64" />
      <div>
        <p className="kicker">Une application Mayelia</p>
        <h2>Mayelia construit des outils utiles, simples et soignés.</h2>
        <p className="creator-by">
          LITORA est créée par <strong>Blessing Lusakumunu</strong>, développeur et fondateur de Mayelia
          (<em>BLESS | DEV 404</em>).
        </p>
        <a className="creator-link" href="#/legal">Mentions et règles</a>
      </div>
    </section>
  );
}

function Legal() {
  return (
    <main className="legal">
      <a className="back" href="#/">← Retour</a>
      <h1>Confidentialité et règles</h1>
      <article className="card">
        <h2>Vos données</h2>
        <ul>
          <li>Seulement votre e-mail et votre pseudo pour créer le compte.</li>
          <li>Jamais vendues, aucune publicité.</li>
          <li>Supprimer votre compte efface vos données.</li>
        </ul>
      </article>
      <article className="card">
        <h2>La communauté</h2>
        <ul>
          <li>Respect avant tout : ni harcèlement, ni menaces, ni haine.</li>
          <li>Tout contenu peut être signalé et examiné.</li>
        </ul>
      </article>
      <article className="card">
        <h2>Publication</h2>
        <ul>
          <li>Publiez vos œuvres, ou celles que vous avez le droit de publier.</li>
          <li>Vous gardez tous vos droits d'auteur.</li>
          <li>Un livre n'est téléchargeable que si son auteur l'autorise.</li>
        </ul>
      </article>
      <p className="legal-contact">Une question ? <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
    </main>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-brand">
        <img src="/mayelia-logo.png" alt="" width="34" height="34" />
        <span>Une application <b>Mayelia</b></span>
      </div>
      <nav className="foot-links" aria-label="Liens">
        {LINKS.map(([label, href]) => (
          <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener">{label}</a>
        ))}
        <a href="#/legal">Confidentialité</a>
      </nav>
      <p className="copy">© 2026 Mayelia</p>
    </footer>
  );
}

export default function App() {
  const route = useRoute();

  // Apparition douce, une seule fois, à l'entrée dans l'écran.
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [route]);

  return (
    <div className="page">
      <Nav />
      {route === 'legal' ? <Legal /> : <Home />}
      <Footer />
    </div>
  );
}
