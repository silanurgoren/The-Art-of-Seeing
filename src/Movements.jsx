
import artworks from './artworks'

const movements = [
  {
    name: 'Renaissance',
    period: 'c. 1400–1600',
    subtitle: 'The rebirth of beauty and knowledge.',
    description: 'Emerging in Italy, the Renaissance revived the ideals of classical antiquity. Humanism, scientific discovery and the study of perspective transformed the way artists represented humanity and the natural world.',
    characteristics: 'Humanism · Linear perspective · Balance · Classical mythology',
    artists: 'Leonardo da Vinci, Sandro Botticelli, Raphael, Michelangelo',
    image: 'school-of-athens'
  },
  {
    name: 'Baroque',
    period: 'c. 1600–1750',
    subtitle: 'A world of drama and emotion.',
    description: 'Baroque art emerged in an age of religious and political transformation. Artists used dramatic lighting, movement and emotional intensity to create powerful experiences that engaged the viewer.',
    characteristics: 'Chiaroscuro · Drama · Movement · Emotional intensity',
    artists: 'Caravaggio, Rembrandt, Johannes Vermeer, Diego Velázquez',
    image: 'calling-of-saint-matthew'
  },
  {
    name: 'Rococo',
    period: 'c. 1715–1780',
    subtitle: 'The elegance of fleeting pleasures.',
    description: 'Developing in eighteenth-century France, Rococo celebrated intimacy, leisure and aristocratic refinement. Its delicate colors and playful compositions offered a lighter alternative to the grandeur of Baroque art.',
    characteristics: 'Pastel colors · Ornament · Romance · Playfulness',
    artists: 'Jean-Honoré Fragonard, François Boucher, Antoine Watteau',
    image: 'the-swing'
  },
  {
    name: 'Neoclassicism',
    period: 'c. 1750–1850',
    subtitle: 'Reason, virtue and the classical ideal.',
    description: 'Inspired by archaeological discoveries and Enlightenment thought, Neoclassicism returned to the artistic principles of ancient Greece and Rome. Its compositions emphasized order, moral virtue and civic responsibility.',
    characteristics: 'Classical ideals · Order · Moral virtue · Precise drawing',
    artists: 'Jacques-Louis David, Jean-Auguste-Dominique Ingres',
    image: 'oath-of-the-horatii'
  },
  {
    name: 'Romanticism',
    period: 'c. 1780–1850',
    subtitle: 'The extraordinary power of feeling.',
    description: 'Romanticism placed imagination, individuality and emotion at the center of artistic expression. Artists explored the sublime power of nature, political freedom and the mysteries of human existence.',
    characteristics: 'Emotion · The sublime · Individualism · Nature',
    artists: 'Caspar David Friedrich, Eugène Delacroix, Théodore Géricault, John Martin',
    image: 'wanderer'
  },
  {
    name: 'Realism',
    period: 'c. 1840–1880',
    subtitle: 'Finding meaning in ordinary lives.',
    description: 'Realism challenged idealized representations of the world by focusing on everyday experiences. Artists depicted workers, rural communities and social inequalities with a new sense of honesty and dignity.',
    characteristics: 'Everyday life · Social observation · Labor · Naturalism',
    artists: 'Gustave Courbet, Jean-François Millet, Honoré Daumier',
    image: 'the-gleaners'
  },
  {
    name: 'Pre-Raphaelite Tradition',
    period: '1848–early 1900s',
    subtitle: 'Beauty between poetry and reality.',
    description: 'Founded in Britain in 1848, the Pre-Raphaelite Brotherhood rejected conventional academic painting. Its members and later followers embraced vivid colors, intricate natural details, literature and medieval imagery.',
    characteristics: 'Literary themes · Symbolism · Rich detail · Medieval inspiration',
    artists: 'John Everett Millais, Dante Gabriel Rossetti, William Holman Hunt, John William Waterhouse',
    image: 'ophelia'
  },
  {
    name: 'Impressionism',
    period: 'c. 1860–1886',
    subtitle: 'The poetry of a passing moment.',
    description: 'Impressionist artists sought to capture the changing effects of light and atmosphere. Painting modern life and outdoor scenes, they challenged academic traditions through visible brushstrokes and unconventional compositions.',
    characteristics: 'Natural light · Visible brushstrokes · Everyday scenes · Fleeting moments',
    artists: 'Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro',
    image: 'impression-sunrise'
  },
  {
    name: 'Post-Impressionism',
    period: 'c. 1886–1905',
    subtitle: 'Beyond what the eye can see.',
    description: 'Post-Impressionist artists developed individual approaches that extended beyond the observation of light. Through expressive color, geometric structure and symbolic imagery, they explored the subjective experience of reality.',
    characteristics: 'Expressive color · Structure · Symbolism · Individual vision',
    artists: 'Vincent van Gogh, Paul Cézanne, Georges Seurat, Paul Gauguin',
    image: 'starry-night'
  },
  {
    name: 'Symbolism',
    period: 'c. 1880–1910',
    subtitle: 'The hidden language of dreams.',
    description: 'Symbolism explored the invisible dimensions of existence through dreams, myths and spiritual imagery. Rather than representing the external world directly, artists sought to express inner emotions and mysterious ideas.',
    characteristics: 'Dreams · Mythology · Spirituality · Inner experience',
    artists: 'Odilon Redon, Gustave Moreau, Arnold Böcklin, Edvard Munch',
    image: 'the-cyclops'
  },
  {
    name: 'Art Nouveau',
    period: 'c. 1890–1914',
    subtitle: 'Where art becomes a way of life.',
    description: 'Art Nouveau sought to unite fine art, design and everyday objects. Inspired by organic forms and flowing lines, artists created decorative compositions that celebrated nature, beauty and craftsmanship.',
    characteristics: 'Organic forms · Decorative patterns · Flowing lines · Nature',
    artists: 'Gustav Klimt, Alphonse Mucha, Aubrey Beardsley',
    image: 'the-kiss'
  },
  {
    name: 'Expressionism',
    period: 'c. 1905–1920s',
    subtitle: 'The world as we feel it.',
    description: 'Expressionism transformed visible reality to communicate subjective emotions. Bold colors, distorted forms and dramatic compositions reflected the psychological and social tensions of the modern world.',
    characteristics: 'Bold colors · Distortion · Subjectivity · Emotional expression',
    artists: 'Franz Marc, Ernst Ludwig Kirchner, Wassily Kandinsky',
    image: 'large-blue-horses'
  }
]

function Movements() {
  function exploreMovement(name) {
    window.dispatchEvent(
      new CustomEvent('selectArtMovement', {
        detail: name
      })
    )

    document.getElementById('gallery')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <section className="movements-section" id="movements">
      <div className="gallery-heading">
        <span className="eyebrow">
          A JOURNEY THROUGH ART HISTORY
        </span>

        <h2>Art through the ages.</h2>

        <p>
          Twelve movements. Centuries of imagination.
          Endless ways of seeing.
        </p>
      </div>

      <div className="movements-intro">
        <p>
          Art is never created in isolation. Every movement
          reflects the ideas, struggles, dreams and
          transformations of its time. Explore how artists
          across centuries have interpreted the world
          around them — and the world within.
        </p>
      </div>

      <div className="movement-list">
        {movements.map((item, index) => {
          const count = artworks.filter(
            art => art.movement === item.name
          ).length

          return (
            <article
              className="movement-card"
              key={item.name}
            >
              <div className="movement-image">
                <img
                  src={`/artworks/${item.image}.jpg`}
                  alt={`${item.name} representative artwork`}
                  loading="lazy"
                />
              </div>

              <div className="movement-content">
                <span className="movement-number">
                  CHAPTER {String(index + 1).padStart(2, '0')}
                </span>

                <span className="movement-period">
                  {item.period}
                </span>

                <h3>{item.name}</h3>

                <p className="movement-subtitle">
                  {item.subtitle}
                </p>

                <p className="movement-description">
                  {item.description}
                </p>

                <div className="movement-facts">
                  <h4>Defining characteristics</h4>
                  <p>{item.characteristics}</p>

                  <h4>Key artists</h4>
                  <p>{item.artists}</p>
                </div>

                <button
                  className="movement-explore"
                  onClick={() => exploreMovement(item.name)}
                >
                  Explore {count} artworks →
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Movements
