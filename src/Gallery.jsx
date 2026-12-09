
import { useState, useEffect } from 'react'
import artworks from './artworks'

function Gallery({ favorites, toggleFavorite, afterGallery }) {
  const [search, setSearch] = useState('')
  const [movement, setMovement] = useState('All artworks')
  const [selectedArt, setSelectedArt] = useState(null)
useEffect(() => {
  function handleMovement(event) {
    setMovement(event.detail)
    setSearch('')
  }

  window.addEventListener(
    'selectArtMovement',
    handleMovement
  )

  return () => {
    window.removeEventListener(
      'selectArtMovement',
      handleMovement
    )
  }
}, [])
  const [reflection, setReflection] = useState('')
  const [savedMessage, setSavedMessage] = useState(false)

  const [journal, setJournal] = useState(() => {
    const saved = localStorage.getItem('artJournal')
    return saved ? JSON.parse(saved) : {}
  })

  useEffect(() => {
    localStorage.setItem('artJournal', JSON.stringify(journal))
  }, [journal])

  function openArtwork(art) {
    setSelectedArt(art)
    setReflection(journal[art.id]?.text || '')
    setSavedMessage(false)
  }

  function saveReflection() {
    if (!reflection.trim()) return

    setJournal(previous => ({
      ...previous,
      [selectedArt.id]: {
        text: reflection.trim(),
        date: new Date().toISOString()
      }
    }))

    setSavedMessage(true)
  }

  function deleteReflection(id) {
    if (!window.confirm('Delete this reflection?')) return

    setJournal(previous => {
      const updated = { ...previous }
      delete updated[id]
      return updated
    })

    if (selectedArt?.id === id) {
      setReflection('')
      setSavedMessage(false)
    }
  }

  useEffect(() => {
    if (!selectedArt) return

    const handleEscape = event => {
      if (event.key === 'Escape') {
        setSelectedArt(null)
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [selectedArt])

  const movements = [
    'All artworks',
    ...new Set(artworks.map(art => art.movement))
  ]

  const filteredArtworks = artworks.filter(art => {
    const matchesSearch =
      `${art.title} ${art.artist}`.toLowerCase()
        .includes(search.toLowerCase())

    const matchesMovement =
      movement === 'All artworks' ||
      art.movement === movement

    return matchesSearch && matchesMovement
  })

  const journalArtworks = artworks
    .filter(art => journal[art.id])
    .sort((a, b) =>
      new Date(journal[b.id].date) -
      new Date(journal[a.id].date)
    )

  return (
    <>
      <section className="gallery" id="gallery">
        <div className="gallery-heading">
          <span className="eyebrow">THE VIRTUAL GALLERY</span>
          <h2>Discover the masterpieces.</h2>
          <p>Find the paintings that speak to your soul.</p>
        </div>

        <input
          className="search-input"
          type="search"
          placeholder="Search paintings or artists..."
          aria-label="Search paintings or artists"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="filters">
          {movements.map(item => (
            <button
              key={item}
              className={movement === item ? 'active' : ''}
              onClick={() => setMovement(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="result-count">
          {filteredArtworks.length} artworks to discover
        </p>

        <div className="artwork-grid">
          {filteredArtworks.map(art => (
            <article className="artwork-card" key={art.id}>
              <img
                src={art.image}
                alt={art.title}
                loading="lazy"
                onClick={() => openArtwork(art)}
                className="clickable-artwork"
              />

              <div className="artwork-info">
                <span className="art-movement">
                  {art.movement}
                </span>

                <h3>{art.title}</h3>
                <p>{art.artist} · {art.year}</p>
                <p>{art.description}</p>

                <button
                  className="view-artwork"
                  onClick={() => openArtwork(art)}
                >
                  Discover this artwork →
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <p>No artworks found. Try another search.</p>
        )}
      </section>
{afterGallery}
      <section className="journal-section" id="journal">
        <div className="gallery-heading">
          <span className="eyebrow">
            THE THINGS ART MAKES US FEEL
          </span>

          <h2>My Journal.</h2>

          <p>
            A collection of thoughts, feelings and quiet discoveries.
          </p>
        </div>

        {journalArtworks.length === 0 ? (
          <div className="empty-journal">
            <span className="journal-symbol">✎</span>

            <h3>Every reflection begins with a moment.</h3>

            <p>
              Find a painting that speaks to you.
              Give yourself a moment to feel,
              and leave your thoughts here.
            </p>

            <a className="primary-button" href="#gallery">
              Find your inspiration →
            </a>
          </div>
        ) : (
          <>
            <p className="result-count">
              {journalArtworks.length} saved reflections
            </p>

            <div className="journal-list">
              {journalArtworks.map(art => (
                <article className="journal-entry" key={art.id}>
                  <div className="journal-image">
                    <img
                      src={art.image}
                      alt={art.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="journal-content">
                    <span className="eyebrow">
                      {new Date(
                        journal[art.id].date
                      ).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>

                    <h3>{art.title}</h3>

                    <p className="journal-artist">
                      {art.artist} · {art.year}
                    </p>

                    <p className="journal-question">
                      {art.question}
                    </p>

                    <p className="journal-text">
                      {journal[art.id].text}
                    </p>

                    <div className="journal-actions">
                      <button
                        onClick={() => openArtwork(art)}
                      >
                        Edit reflection
                      </button>

                      <button
                        onClick={() => deleteReflection(art.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {selectedArt && (
        <div
          className="artwork-overlay"
          onClick={() => setSelectedArt(null)}
        >
          <div
            className="artwork-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="artwork-modal-title"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close artwork"
              onClick={() => setSelectedArt(null)}
              autoFocus
            >
              ×
            </button>

            <div className="modal-image">
              <img
                src={selectedArt.image}
                alt={selectedArt.title}
              />
            </div>

            <div className="modal-content">
              <span className="eyebrow">
                {selectedArt.movement}
              </span>

              <h2 id="artwork-modal-title">
                {selectedArt.title}
              </h2>

              <p className="modal-artist">
                {selectedArt.artist} · {selectedArt.year}
              </p>

              <button
                className={`favorite-button ${
                  favorites.includes(selectedArt.id)
                    ? 'saved'
                    : ''
                }`}
                onClick={() => toggleFavorite(selectedArt.id)}
              >
                {favorites.includes(selectedArt.id)
                  ? '♥ Added to my collection'
                  : '♡ Add to my collection'}
              </button>

              <div className="modal-description">
                <h3>Behind the painting</h3>
                <p>{selectedArt.description}</p>
              </div>

              <div className="reflection-section">
                <span className="eyebrow">
                  THE ART OF REFLECTION
                </span>

                <h3>A moment with yourself.</h3>

                <p>{selectedArt.question}</p>

                <span className="reflection-note">
                  Take your time. There is no right or wrong answer.
                </span>

                <textarea
                  className="reflection-input"
                  placeholder="Let your thoughts flow..."
                  aria-label="Your personal reflection"
                  value={reflection}
                  onChange={e => {
                    setReflection(e.target.value)
                    setSavedMessage(false)
                  }}
                  rows={5}
                />

                <button
                  className="save-reflection"
                  onClick={saveReflection}
                  disabled={!reflection.trim()}
                >
                  {journal[selectedArt.id]
                    ? 'Update reflection →'
                    : 'Save reflection →'}
                </button>

                {savedMessage && (
                  <p className="saved-message" role="status">
                    ✓ Your reflection has been saved.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Gallery
