import React, { useEffect, useState } from "react";
import "./App.css";

const images = {
  hero:
    "https://www.jornaldocomercio.com/_midias/jpg/2022/11/23/dingo_bells___2020_por__viniangeli_vinicius_angeli_web_78-9848605.jpg",

  early:
    "https://ogimg.infoglobo.com.br/in/15923952-6a8-64d/FT1086A/dingo.jpg",

  lolla:
    "https://s2.glbimg.com/b4KAyLZ2IjB3fCxhkz2UrN2suao%3D/0x0%3A1771x1179/690x0/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/apis/c02e4fb35e274e0a8a2bd31a8f3acd52/dingo-bells-04-ph-rodrigo-marroni.jpg",

  studio:
    "https://www.rbsdirect.com.br/imagesrc/24464467.jpg?format=webp&w=1200",

  portrait:
    "https://www.sesc-rs.com.br/wp-content/uploads/2020/02/Dingo-Bells-_credito-Gabriela-Mo.jpg"
};

const albums = [
  {
    year: "2015",
    title: "Maravilhas da Vida Moderna",
    type: "Álbum de estúdio",
    description:
      "Primeiro álbum da banda, lançado de forma independente através de financiamento coletivo.",
    color: "#ff784b",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfXAyKzZQzKsxKwAcySKZ8a0WsPCi20-n0Mya7nAdl5P-XxeO_voKD1oE&s=10"
  },
  {
    year: "2018",
    title: "Todo Mundo Vai Mudar",
    type: "Álbum de estúdio",
    description:
      "Segundo álbum da banda, marcado por uma sonoridade mais madura e letras sobre transformação.",
    color: "#f25e9c",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzd1LOTXC2YdYcjc5KsId2sYuaKNopt96F1qa-pX6kCnzqzev_dGNMdIkr&s=10"
  },
  {
    year: "2022",
    title: "A Vida É Uma Granada",
    type: "Álbum de estúdio",
    description:
      "Álbum produzido durante a pandemia e lançado já na nova fase como DINGO.",
    color: "#63d9dd",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP93zmuu9Xch9ZXHhCYiebzNrLD3UXPGJbu8pbDiGZK9vfYNH8Te3z_8c&s=10"
  }
];
const timeline = [
  {
    year: "2013",
    title: "Os primeiros registros",
    text:
      "A trajetória fonográfica começa com o single Lobo do Mar, em parceria com Hélio Flanders."
  },
  {
    year: "2015",
    title: "Maravilhas da Vida Moderna",
    text:
      "A banda lança seu primeiro álbum independente e conquista dois Prêmios Açorianos."
  },
  {
    year: "2016",
    title: "Lollapalooza",
    text:
      "A Dingo Bells chega ao Lollapalooza Brasil e amplia sua presença no cenário nacional."
  },
  {
    year: "2018",
    title: "Todo Mundo Vai Mudar",
    text:
      "O segundo álbum recebe destaque da crítica e aparece entre os discos brasileiros relevantes daquele ano."
  },
  {
    year: "2020",
    title: "Uma pausa forçada",
    text:
      "Durante a pandemia, a banda desenvolve novos projetos enquanto prepara seu próximo álbum."
  },
  {
    year: "2022",
    title: "Dingo Bells vira DINGO",
    text:
      "Em setembro, o grupo anuncia a mudança de nome. Pouco depois, lança A Vida É Uma Granada."
  },
  {
    year: "2025",
    title: "10 anos de Maravilhas",
    text:
      "A banda revisita sua história com uma edição Deluxe de 10 anos de seu primeiro álbum."
  }
];

const members = [
  {
    name: "Rodrigo Fischmann",
    role: "Voz e bateria"
  },
  {
    name: "Diogo Brochmann",
    role: "Guitarra e voz"
  },
  {
    name: "Felipe Kautz",
    role: "Baixo e voz"
  },
  {
    name: "Fabricio Gambogi",
    role: "Guitarra e arranjos"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShowTopButton(window.scrollY > 600);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToSection(id) {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }

    setMenuOpen(false);
  }

  return (
    <div className="app">

      {/* NAVBAR */}

      <header className="navbar">

        <button
          className="logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          DINGO<span>•</span>
        </button>

        <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

          <button onClick={() => scrollToSection("historia")}>
            História
          </button>

          <button onClick={() => scrollToSection("discos")}>
            Discos
          </button>

          <button onClick={() => scrollToSection("integrantes")}>
            Integrantes
          </button>

          <button onClick={() => scrollToSection("legado")}>
            Legado
          </button>

        </nav>

        <div className="nav-right">

          <a
            href="https://open.spotify.com/intl-pt/artist/2sUDjU3jdpKtqxUMn0GRc4"
            target="_blank"
            rel="noreferrer"
            className="spotify-button"
          >
            ♫ Ouvir
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>

        </div>

      </header>


      {/* HERO */}

      <section className="hero">

        <div
          className="hero-background"
          style={{
            backgroundImage: `url("${images.hero}")`
          }}
        />

        <div className="hero-overlay" />

        <div className="hero-content">

          <div className="hero-label">
            ✦ PORTO ALEGRE → BRASIL
          </div>

          <h1>
            Uma banda
            <br />
            sobre <i>mudar.</i>
          </h1>

          <p>
            A história da DINGO — antiga Dingo Bells —
            contada através de discos, transformações,
            palcos e uma boa dose de caos.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => scrollToSection("historia")}
            >
              Começar a história ↓
            </button>

            <a
              className="secondary-button"
              href="https://www.youtube.com/watch?v=oybAg_DOpkg"
              target="_blank"
              rel="noreferrer"
            >
              ▶ A Vida É Uma Granada
            </a>

          </div>

        </div>

        <div className="hero-credit">
          DINGO · 2022 · Foto: Vinícius Angeli
        </div>

      </section>


      {/* INTRO */}

      <section className="section intro" id="historia">

        <div className="intro-number">

          <strong>20+</strong>

          <span>
            anos
            <br />
            de estrada
          </span>

        </div>

        <div className="intro-text">

          <span className="eyebrow">
            DE ONDE VEIO
          </span>

          <h2>
            Quatro amigos,
            <br />
            uma cidade e uma
            <br />
            história que continua
            <br />
            <i>mudando.</i>
          </h2>

          <p>
            Natural de Porto Alegre, a DINGO surgiu ainda
            nos tempos de escola, quando amigos começaram
            a aprender a tocar juntos.
          </p>

          <p>
            O grupo construiu uma identidade pop dentro
            da cena independente gaúcha e, ao longo dos
            anos, levou suas músicas para grandes festivais
            e diferentes regiões do país.
          </p>

          <p>
            Em 2022, veio uma das maiores transformações:
            Dingo Bells passou a se chamar simplesmente
            <strong> DINGO.</strong>
          </p>

        </div>

      </section>


      {/* FOTO ANTIGA */}

      <section className="photo-section">

        <img
          src={images.early}
          alt="Dingo Bells em registro antigo"
        />

        <div className="photo-card">

          <span>ARQUIVO</span>

          <h3>
            Antes do nome DINGO
          </h3>

          <p>
            O grupo passou pela cena independente gaúcha
            antes de ganhar projeção nacional.
          </p>

        </div>

      </section>


      {/* TIMELINE */}

      <section className="section timeline-section">

        <div className="section-heading">

          <div>

            <span className="eyebrow">
              LINHA DO TEMPO
            </span>

            <h2>
              Tudo muda,
              <br />
              mas deixa rastros.
            </h2>

          </div>

        </div>

        <div className="timeline">

          {timeline.map((item, index) => (

            <div
              className="timeline-item"
              key={item.year}
            >

              <div className="timeline-year">
                {item.year}
              </div>

              <div className="timeline-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="timeline-content">

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* LOLLAPALOOZA */}

      <section className="feature">

        <div className="feature-image">

          <img
            src={images.lolla}
            alt="Dingo Bells no Lollapalooza"
          />

        </div>

        <div className="feature-text">

          <span className="eyebrow">
            FORA DE CASA
          </span>

          <h2>
            Do sul para
            <br />
            o mapa inteiro.
          </h2>

          <p>
            A banda passou por festivais como Lollapalooza
            Brasil, SXSW, Planeta Atlântida, Se Rasgum
            e MECA.
          </p>

          <p>
            Também dividiu palcos com nomes como Ringo
            Starr, Television e Maroon 5 em Porto Alegre.
          </p>

          <div className="stats">

            <div>
              <strong>RS</strong>
              <span>Origem</span>
            </div>

            <div>
              <strong>BR</strong>
              <span>Circulação</span>
            </div>

            <div>
              <strong>LIVE</strong>
              <span>Identidade</span>
            </div>

          </div>

        </div>

      </section>


      {/* DISCOS */}

      <section className="section albums" id="discos">

        <div className="section-heading">

          <div>

            <span className="eyebrow">
              DISCOGRAFIA ESSENCIAL
            </span>

            <h2>
              Três discos.
              <br />
              Três momentos.
            </h2>

          </div>

          <span className="hint">
            Clique em um álbum
          </span>

        </div>

        <div className="album-grid">

          {albums.map((album) => (

            

            <button
              className="album-card"
              key={album.title}
              onClick={() => setSelectedAlbum(album)}
            >

              <div className="album-header">

                <span>
                  {album.year}
                </span>

                <span>
                  DINGO
                </span>

              </div>

              <div className="album-art">
  <img
    src={album.image}
    alt={`Capa do álbum ${album.title}`}
  />
</div>

              <div className="album-info">

                <span>
                  {album.type}
                </span>

                <h3>
                  {album.title}
                </h3>

                <p>
                  {album.description}
                </p>

                <small>
                  Explorar →
                </small>

              </div>

            </button>

          ))}

        </div>

      </section>


      {/* ESTÚDIO */}

      <section className="section studio">

        <div className="studio-image">

          <img
            src={images.studio}
            alt="Dingo Bells em sessão fotográfica"
          />

        </div>

        <div className="studio-text">

          <span className="eyebrow">
            POR TRÁS DO SOM
          </span>

          <h2>
            O estúdio também
            <br />
            faz parte da história.
          </h2>

          <p>
            A produção de A Vida É Uma Granada aconteceu
            em um período completamente diferente para
            a banda: a pandemia.
          </p>

          <p>
            O isolamento e as mudanças daquele período
            acabaram influenciando o processo criativo,
            a convivência e a própria maneira de produzir
            o disco.
          </p>

          <div className="quote">

            <span>“</span>

            <p>
              Vida e música reverberando juntas sob
              circunstâncias extraordinárias.
            </p>

          </div>

          <a
            href="https://www.youtube.com/watch?v=oybAg_DOpkg"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Assistir ao documentário ↗
          </a>

        </div>

      </section>


      {/* INTEGRANTES */}

      <section className="section members" id="integrantes">

        <div className="section-heading">

          <div>

            <span className="eyebrow">
              O QUARTETO
            </span>

            <h2>
              Quatro peças
              <br />
              do mesmo organismo.
            </h2>

          </div>

        </div>

        <div className="members-grid">

          <div className="members-image">

            <img
              src={images.portrait}
              alt="Integrantes da Dingo Bells"
            />

          </div>

          <div className="members-list">

            {members.map((member, index) => (

              <div
                className="member"
                key={member.name}
              >

                <span className="member-number">
                  0{index + 1}
                </span>

                <div>

                  <h3>
                    {member.name}
                  </h3>

                  <p>
                    {member.role}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* LEGADO */}

      <section className="legacy" id="legado">

        <div className="legacy-content">

          <span className="eyebrow">
            LEGADO
          </span>

          <h2>
            Não é só sobre
            <br />
            olhar para trás.
          </h2>

          <p>
            O mais interessante na trajetória da DINGO
            é justamente a ideia de movimento.
          </p>

          <p>
            Uma banda que começou entre amigos, passou
            pela cena independente, chegou a grandes
            festivais, mudou de nome e continuou criando.
          </p>

          <div className="legacy-links">

            <a
              href="https://open.spotify.com/intl-pt/artist/2sUDjU3jdpKtqxUMn0GRc4"
              target="_blank"
              rel="noreferrer"
            >
              Spotify ↗
            </a>

            <a
              href="https://www.youtube.com/@dingobanda"
              target="_blank"
              rel="noreferrer"
            >
              YouTube ↗
            </a>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer>

        <div>

          <strong>
            DINGO<span>•</span>
          </strong>

          <p>
            Uma experiência sobre a trajetória da banda.
          </p>

        </div>

        <div className="footer-info">

          <span>
            📍 Porto Alegre, RS
          </span>

          <span>
            2013 → hoje
          </span>

        </div>

      </footer>


      {/* BOTÃO VOLTAR AO TOPO */}

      {showTopButton && (

        <button
          className="back-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            })
          }
        >
          ↑
        </button>

      )}


      {/* MODAL DO ÁLBUM */}

      {selectedAlbum && (

        <div
          className="modal-background"
          onClick={() => setSelectedAlbum(null)}
        >

          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedAlbum(null)}
            >
              ×
            </button>

            <div
              className="modal-art"
              style={{
                backgroundColor: selectedAlbum.color
              }}
            >

              <div className="modal-vinyl">
                ◉
              </div>

              <strong>
                {selectedAlbum.year}
              </strong>

            </div>

            <div className="modal-content">

              <span className="eyebrow">
                {selectedAlbum.type}
              </span>

              <h2>
                {selectedAlbum.title}
              </h2>

              <p>
                {selectedAlbum.description}
              </p>

              <a
                href="https://open.spotify.com/intl-pt/artist/2sUDjU3jdpKtqxUMn0GRc4"
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                Ouvir no Spotify
              </a>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;