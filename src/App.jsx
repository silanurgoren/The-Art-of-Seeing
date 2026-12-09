
import { useState, useEffect } from 'react'
import Gallery from './Gallery'
import Movements from './Movements'
import artworks from './artworks'

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('artFavorites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(
      'artFavorites',
      JSON.stringify(favorites)
    )
  }, [favorites])

  function toggleFavorite(id) {
    setFavorites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    )
  }

  const collection = artworks.filter(art =>
    favorites.includes(art.id)
  )

  return (
    <>
      <header className="navbar">
        <a className="logo" href="#home">
          The Art of Seeing.
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#discover">Discover</a>
          <a href="#movements">Art Movements</a>
          <a href="#collection">My Collection</a>
          <a href="#journal">My Journal</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <span className="eyebrow">
              A PERSONAL ART JOURNAL
            </span>

            <h1>The Art<br />of Seeing.</h1>

            <p className="slogan">
              To look is human. To see is an art.
            </p>

            <p className="description">
              A quiet space to explore the world of art,
              collect the paintings that speak to you,
              and discover yourself through them.
            </p>

            <a className="primary-button" href="#discover">
              Explore the gallery →
            </a>
          </div>

          <figure className="hero-art">
            <img
              src="/soul-of-the-rose.jpg"
              alt="The Soul of the Rose by John William Waterhouse"
            />

            <figcaption>
              The Soul of the Rose — John William Waterhouse, 1908
            </figcaption>
          </figure>
        </section>

        <section className="manifesto" id="discover">
          <span className="eyebrow">
            THE BEAUTY OF LOOKING CLOSER
          </span>

          <h2>Discover. Feel. Reflect. Remember.</h2>

          <p>
            Every painting tells a story. What does it tell you?
          </p>
        </section>

        <Gallery
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          afterGallery={
            <>
              <Movements />

              <section
                className="collection-section"
                id="collection"
              >
                <div className="gallery-heading">
                  <span className="eyebrow">
                    YOUR PERSONAL MUSEUM
                  </span>

                  <h2>My Collection.</h2>

                  <p>
                    A little gallery of everything that moved you.
                  </p>
                </div>

                {collection.length === 0 ? (
                  <div className="empty-collection">
                    <span className="empty-heart">♡</span>

                    <h3>
                      Every collection begins with a feeling.
                    </h3>

                    <p>
                      Save the artworks that speak to you
                      and make this space your own.
                    </p>

                    <a
                      className="primary-button"
                      href="#gallery"
                    >
                      Discover artworks →
                    </a>
                  </div>
                ) : (
                  <>
                    <p className="result-count">
                      {collection.length} saved artworks
                    </p>

                    <div className="artwork-grid">
                      {collection.map(art => (
                        <article
                          className="artwork-card"
                          key={art.id}
                        >
                          <img
                            src={art.image}
                            alt={art.title}
                            loading="lazy"
                          />

                          <div className="artwork-info">
                            <span className="art-movement">
                              {art.movement}
                            </span>

                            <h3>{art.title}</h3>

                            <p>
                              {art.artist} · {art.year}
                            </p>

                            <button
                              className="favorite-button saved"
                              onClick={() =>
                                toggleFavorite(art.id)
                              }
                            >
                              ♥ Remove from collection
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </section>
            </>
          }
        />
      </main>

      <footer>
        <p className="footer-title">
          The Art of Seeing.
        </p>

        <p className="footer-slogan">
          To look is human. To see is an art.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#discover">Discover</a>
          <a href="#movements">Art Movements</a>
          <a href="#collection">My Collection</a>
          <a href="#journal">My Journal</a>
          <a href="/sources.html">Artworks & Sources</a>
        </div>

        <p className="footer-credit">
          An educational web development project · 2026
          <br />
          Created with curiosity, creativity and a love of art.
          <br />
          60 artworks · 12 art movements · Endless reflections
        </p>
      </footer>
    </>
  )
}

export default App
