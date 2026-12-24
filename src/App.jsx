
import { useRef, useState } from "react";
import "./App.css";

const INSTAGRAM_MESSAGES = "https://www.instagram.com/direct/inbox/";

const creations = [
  {
    number: "01",
    title: "Collection Florale",
    type: "Romantique & florale",
    description: "Des créations délicates, fleuries et romantiques.",
    models: [
      {
        number: "01",
        title: "Lina & Adam",
        type: "Invitation florale",
        description: "Une invitation romantique et élégante.",
        url: "https://babelfarah.github.io/LinaetAdam/",
        available: true,
      },
      {
        number: "02",
        title: "Éclosion d'amour",
        type: "Modèle floral",
        description: "Une création délicate aux fleurs pastel.",
        available: false,
      },
      {
        number: "03",
        title: "Jardin romantique",
        type: "Modèle floral",
        description: "Un univers inspiré des jardins fleuris.",
        available: false,
      },
      {
        number: "04",
        title: "Rose éternelle",
        type: "Modèle floral",
        description: "Une invitation douce et raffinée.",
        available: false,
      },
    ],
  },
  {
    number: "02",
    title: "Collection Marocaine",
    type: "Tradition & élégance",
    description: "L'art marocain au cœur de vos célébrations.",
    models: [
      {
        number: "01",
        title: "Palais Royal",
        type: "Modèle marocain",
        description: "Un univers inspiré des palais marocains.",
        available: false,
      },
      {
        number: "02",
        title: "Mille et une nuits",
        type: "Modèle marocain",
        description: "Une invitation aux détails orientaux.",
        available: false,
      },
      {
        number: "03",
        title: "Riad d'amour",
        type: "Modèle marocain",
        description: "Une ambiance traditionnelle et chaleureuse.",
        available: false,
      },
      {
        number: "04",
        title: "Zellige Prestige",
        type: "Modèle marocain",
        description: "L'élégance des motifs marocains.",
        available: false,
      },
    ],
  },
  {
    number: "03",
    title: "Collection Moderne",
    type: "Contemporaine & minimaliste",
    description: "Des invitations modernes aux lignes épurées.",
    models: [
      {
        number: "01",
        title: "Modern Love",
        type: "Modèle contemporain",
        description: "Une invitation moderne et minimaliste.",
        available: false,
      },
      {
        number: "02",
        title: "Pure Élégance",
        type: "Modèle contemporain",
        description: "La beauté de la simplicité.",
        available: false,
      },
      {
        number: "03",
        title: "Golden Moment",
        type: "Modèle contemporain",
        description: "Une touche dorée et contemporaine.",
        available: false,
      },
      {
        number: "04",
        title: "Minimal Romance",
        type: "Modèle contemporain",
        description: "Un design doux et épuré.",
        available: false,
      },
    ],
  },
];

function Ornament({ className = "" }) {
  return (
    <div className={`ornament ${className}`}>
      <div className="ornament-inner">
        <span>✦</span>
        <span>❖</span>
        <span>✦</span>
      </div>
    </div>
  );
}

function InteractiveCard() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setRotation({ x: -y * 22, y: x * 25 });
  }

  function resetCard() {
    setRotation({ x: 0, y: 0 });
  }

  return (
    <div
      className="hero-object interactive-object"
      onMouseMove={handleMove}
      onMouseLeave={resetCard}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (!touch) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = (touch.clientX - rect.left) / rect.width - 0.5;
        const y = (touch.clientY - rect.top) / rect.height - 0.5;

        setRotation({ x: -y * 15, y: x * 18 });
      }}
      onTouchEnd={resetCard}
    >
      <div className="gold-ring ring-one" />
      <div className="gold-ring ring-two" />

      <div
        className="floating-card"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        <div className="card-border">
          <p>بسم الله الرحمن الرحيم</p>
          <div className="card-star">✧</div>
          <h2>Une célébration</h2>
          <h3>inoubliable</h3>
          <div className="card-line" />
          <small>UNE CRÉATION BAB EL FARAH</small>
        </div>
      </div>

      <div className="object-shadow" />
    </div>
  );
}

function CataloguePage({ collection, onBack }) {
  return (
    <section
      className="catalogue-page"
      style={{
        minHeight: "75vh",
        padding: "90px 7% 100px",
        background: "#f8f3ea",
        color: "#351019",
      }}
    >
      <button
        type="button"
        onClick={onBack}
        style={{
          background: "transparent",
          border: "1px solid #c6a46a",
          color: "#641f30",
          padding: "12px 22px",
          cursor: "pointer",
          fontFamily: "inherit",
          marginBottom: "45px",
        }}
      >
        ← Retour aux collections
      </button>

      <div style={{ textAlign: "center", marginBottom: "55px" }}>
        <p className="eyebrow">BAB EL FARAH — NOS CRÉATIONS</p>

        <h1
          style={{
            fontFamily: "inherit",
            fontSize: "clamp(30px, 5vw, 48px)",
            color: "#351019",
            margin: "15px 0",
          }}
        >
          {collection.title}
        </h1>

        <p style={{ color: "#806b61", lineHeight: 1.8 }}>
          {collection.description}
        </p>

        <div
          style={{
            width: "65px",
            height: "2px",
            background: "#c6a46a",
            margin: "25px auto",
          }}
        />
      </div>

      <div
        className="catalogue-grid"
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
          gap: "28px",
          maxWidth: "1150px",
          margin: "0 auto",
        }}
      >
        {collection.models.map((model) => (
          <article
            key={model.number}
            className="catalogue-card"
            style={{
              background: "#fffdf9",
              border: "1px solid #e9dcc5",
              padding: "14px",
              textAlign: "center",
              boxShadow: "0 12px 35px rgba(53, 16, 25, 0.07)",
            }}
          >
            <div
              style={{
                minHeight: "230px",
                background: "linear-gradient(145deg, #351019, #641f30)",
                color: "#c6a46a",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px",
              }}
            >
              <span style={{ fontSize: "13px", letterSpacing: "3px" }}>
                BAB EL FARAH
              </span>

              <span
                style={{
                  fontSize: "48px",
                  margin: "20px 0",
                  fontFamily: "serif",
                }}
              >
                ✧
              </span>

              <h3
                style={{
                  fontFamily: "serif",
                  fontSize: "23px",
                  fontWeight: "normal",
                  margin: 0,
                }}
              >
                {model.title}
              </h3>

              <span
                style={{
                  fontSize: "11px",
                  marginTop: "20px",
                  letterSpacing: "2px",
                }}
              >
                {model.number} — 04
              </span>
            </div>

            <div style={{ padding: "20px 8px 10px" }}>
              <p
                style={{
                  color: "#a18a70",
                  fontSize: "12px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                {model.type}
              </p>

              <h3
                style={{
                  color: "#351019",
                  fontFamily: "serif",
                  fontSize: "21px",
                  margin: "10px 0",
                }}
              >
                {model.title}
              </h3>

              <p
                style={{
                  color: "#806b61",
                  fontSize: "13px",
                  lineHeight: 1.7,
                  minHeight: "44px",
                }}
              >
                {model.description}
              </p>

              {model.available ? (
                <a
                  href={model.url}
                  target="_blank"
                  rel="noreferrer"
                  className="collection-discover"
                  style={{
                    display: "inline-block",
                    marginTop: "15px",
                    textDecoration: "none",
                  }}
                >
                  Voir l'invitation ↗
                </a>
              ) : (
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "15px",
                    padding: "10px 15px",
                    border: "1px solid #e9dcc5",
                    color: "#a18a70",
                    fontSize: "12px",
                    letterSpacing: "1px",
                  }}
                >
                  Bientôt disponible
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [active, setActive] = useState(0);
  const [selectedCollection, setSelectedCollection] = useState(null);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function toggleMusic() {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      try {
        await audioRef.current.play();
      } catch (error) {
        console.error("Erreur de lecture musicale :", error);
      }
    }
  }

  function openCollection(item) {
    setSelectedCollection(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeCollection() {
    setSelectedCollection(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main>
      <audio
        ref={audioRef}
        src="/audio/babelfarah.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className={`music-button ${isPlaying ? "playing" : ""}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mettre la musique en pause" : "Lancer la musique"}
        title={isPlaying ? "Mettre en pause" : "Écouter la musique"}
      >
        <span>{isPlaying ? "Ⅱ" : "♫"}</span>
      </button>

      <header className="navbar">
        <a className="logo" href="#home" onClick={closeCollection}>
          BAB <span>EL</span> FARAH
          <small>باب الفرح</small>
        </a>

        <nav>
          <a href="#home" onClick={closeCollection}>Accueil</a>
          <a href="#about" onClick={closeCollection}>Notre univers</a>
          <a href="#creations" onClick={closeCollection}>Créations</a>
          <a href="#contact" onClick={closeCollection}>Contact</a>
        </nav>

        <a
          className="nav-button"
          href={INSTAGRAM_MESSAGES}
          target="_blank"
          rel="noreferrer"
        >
          Créer mon invitation
        </a>
      </header>

      {selectedCollection ? (
        <CataloguePage
          collection={selectedCollection}
          onBack={closeCollection}
        />
      ) : (
        <>
          <section className="hero" id="home">
            <div className="background-pattern" />
            <Ornament className="ornament-left" />
            <Ornament className="ornament-right" />

            <div className="hero-content">
              <p className="eyebrow">L'ART DE CÉLÉBRER</p>

              <h1>
                Votre histoire mérite
                <br />
                <span>une entrée magique</span>
              </h1>

              <p className="hero-description">
                Des invitations digitales immersives,
                où l'élégance marocaine rencontre
                la magie du numérique.
              </p>

              <a href="#creations" className="gold-button">
                Découvrir notre univers <span>↗</span>
              </a>
            </div>

            <InteractiveCard />

            <div className="hero-bottom">
              <span>01 — 03</span>
              <span>UNIVERS DIGITAL • ARTISANAT • ÉLÉGANCE</span>
              <span>SCROLL ↓</span>
            </div>
          </section>

          <section className="about" id="about">
            <p className="eyebrow">NOTRE SIGNATURE</p>

            <h2>
              L'émotion d'un grand jour,
              <br />
              <span>dans une expérience unique.</span>
            </h2>

            <p>
              Bab El Farah imagine des invitations digitales
              personnalisées, inspirées de l'art et du raffinement
              marocains. Chaque création raconte une histoire.
            </p>
          </section>

          <section className="creations" id="creations">
            <p className="eyebrow">NOS COLLECTIONS</p>
            <h2>Un univers à découvrir</h2>

            <div className="collection-list">
              {creations.map((item, index) => (
                <article
                  key={item.number}
                  className={`collection-card ${
                    active === index ? "selected" : ""
                  }`}
                  onMouseEnter={() => setActive(index)}
                >
                  <div className="collection-art">
                    <div className="collection-frame">
                      <span>{item.number}</span>
                      <div className="collection-star">✧</div>
                      <h3>{item.title}</h3>
                      <p>BAB EL FARAH</p>
                    </div>
                  </div>

                  <div className="collection-info">
                    <span>{item.type}</span>
                    <h3>{item.title}</h3>

                    <button
                      type="button"
                      className="collection-discover"
                      onClick={() => openCollection(item)}
                    >
                      Découvrir la collection ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="contact" id="contact">
            <p className="eyebrow">VOTRE HISTOIRE COMMENCE ICI</p>
            <h2>Créons ensemble quelque chose d'unique.</h2>

            <a
              href={INSTAGRAM_MESSAGES}
              className="gold-button"
              target="_blank"
              rel="noreferrer"
            >
              Parlons de votre projet ↗
            </a>
          </section>

          <footer>
            <div className="logo footer-logo">
              BAB <span>EL</span> FARAH
              <small>باب الفرح</small>
            </div>

            <p>
              © 2026 BAB EL FARAH — L'élégance de vos célébrations.
            </p>
          </footer>
        </>
      )}
    </main>
  );
}
