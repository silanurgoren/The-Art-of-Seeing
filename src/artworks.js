
const artworks = [
  // RENAISSANCE
  [1, "The Birth of Venus", "Sandro Botticelli", "c. 1485", "Renaissance", "birth-of-venus", "Venus emerges from the sea, embodying an ideal of beauty inspired by classical mythology.", "What does beauty mean to you?"],
  [2, "Primavera", "Sandro Botticelli", "c. 1482", "Renaissance", "primavera", "A mythological garden celebrates spring, love and renewal.", "What makes you feel renewed?"],
  [3, "Mona Lisa", "Leonardo da Vinci", "c. 1503–1519", "Renaissance", "mona-lisa", "An enigmatic expression invites endless interpretations of human emotion.", "What might a smile conceal?"],
  [4, "The Last Supper", "Leonardo da Vinci", "1495–1498", "Renaissance", "last-supper", "A dramatic moment reveals different human responses to the announcement of betrayal.", "How do you respond when trust is broken?"],
  [5, "The School of Athens", "Raphael", "1509–1511", "Renaissance", "school-of-athens", "Ancient philosophers gather in an imagined space dedicated to knowledge and reason.", "What question would you ask a great philosopher?"],

  // BAROQUE
  [6, "Girl with a Pearl Earring", "Johannes Vermeer", "c. 1665", "Baroque", "girl-with-a-pearl-earring", "Soft light and an intimate gaze create a mysterious encounter.", "What do you notice in her expression?"],
  [7, "Narcissus", "Attributed to Caravaggio", "c. 1597–1599", "Baroque", "narcissus", "A young man becomes captivated by his own reflection.", "How does self-perception shape your identity?"],
  [8, "Las Meninas", "Diego Velázquez", "1656", "Baroque", "las-meninas", "A royal interior challenges the boundaries between observer and subject.", "How does your perspective change what you see?"],
  [9, "The Night Watch", "Rembrandt", "1642", "Baroque", "night-watch", "Dramatic light transforms a group portrait into a scene filled with movement.", "Where does your attention naturally go?"],
  [10, "The Calling of Saint Matthew", "Caravaggio", "1599–1600", "Baroque", "calling-of-saint-matthew", "A beam of light illuminates a moment of spiritual transformation.", "Have you experienced a moment that changed your direction?"],

  // ROCOCO
  [11, "The Swing", "Jean-Honoré Fragonard", "1767", "Rococo", "the-swing", "A playful garden scene captures the elegance and flirtation of aristocratic life.", "What does carefree happiness look like to you?"],
  [12, "The Stolen Kiss", "Jean-Honoré Fragonard", "c. 1788", "Rococo", "stolen-kiss", "A fleeting romantic encounter unfolds in an elegant interior.", "Why do fleeting moments sometimes remain with us?"],
  [13, "The Embarkation for Cythera", "Antoine Watteau", "1717", "Rococo", "cythera", "Dreamlike lovers gather on an island associated with Venus.", "Is anticipation sometimes more beautiful than reality?"],
  [14, "The Toilet of Venus", "François Boucher", "1751", "Rococo", "toilet-of-venus", "Mythology becomes an intimate celebration of luxury and beauty.", "How do rituals influence the way you feel?"],
  [15, "The Love Letter", "Jean-Honoré Fragonard", "c. 1770", "Rococo", "love-letter", "An intimate scene suggests affection and private communication.", "What would you write in a letter to someone you miss?"],

  // NEOCLASSICISM
  [16, "The Death of Marat", "Jacques-Louis David", "1793", "Neoclassicism", "death-of-marat", "A revolutionary death is transformed into a powerful political image.", "How can art influence collective memory?"],
  [17, "Oath of the Horatii", "Jacques-Louis David", "1784", "Neoclassicism", "oath-of-the-horatii", "Duty and sacrifice confront personal emotion in a Roman legend.", "When does duty conflict with personal desire?"],
  [18, "The Death of Socrates", "Jacques-Louis David", "1787", "Neoclassicism", "death-of-socrates", "Socrates faces death while remaining committed to his philosophical convictions.", "Which principle would you refuse to abandon?"],
  [19, "Napoleon Crossing the Alps", "Jacques-Louis David", "1801–1805", "Neoclassicism", "napoleon-crossing", "An idealized portrait constructs an image of heroic leadership.", "What separates leadership from the performance of power?"],
  [20, "Grande Odalisque", "Jean-Auguste-Dominique Ingres", "1814", "Neoclassicism", "grande-odalisque", "Elongated forms and imagined exoticism challenge anatomical realism.", "How do cultural ideals shape our understanding of beauty?"],

  // ROMANTICISM
  [21, "Wanderer above the Sea of Fog", "Caspar David Friedrich", "c. 1818", "Romanticism", "wanderer", "A solitary figure confronts the vastness and mystery of nature.", "How do you feel when facing the unknown?"],
  [22, "The Great Day of His Wrath", "John Martin", "1851–1853", "Romanticism", "great-day-of-his-wrath", "An overwhelming landscape evokes destruction and the sublime.", "What makes you feel small in the universe?"],
  [23, "Liberty Leading the People", "Eugène Delacroix", "1830", "Romanticism", "liberty-leading", "Liberty becomes a symbolic figure leading people through revolution.", "What does freedom mean to you?"],
  [24, "The Raft of the Medusa", "Théodore Géricault", "1818–1819", "Romanticism", "raft-of-the-medusa", "Human suffering and fragile hope emerge from a maritime disaster.", "What helps you hold on to hope?"],
  [25, "The Monk by the Sea", "Caspar David Friedrich", "1808–1810", "Romanticism", "monk-by-the-sea", "A solitary figure stands before an immense and nearly empty seascape.", "What do you discover in silence?"],

  // REALISM
  [26, "The Gleaners", "Jean-François Millet", "1857", "Realism", "the-gleaners", "Three rural workers gather leftover grain, revealing the dignity of ordinary labor.", "Whose everyday efforts often go unnoticed?"],
  [27, "The Stone Breakers", "Gustave Courbet", "1849", "Realism", "stone-breakers", "Physical labor is portrayed without romantic idealization.", "What does meaningful work mean to you?"],
  [28, "A Burial at Ornans", "Gustave Courbet", "1849–1850", "Realism", "burial-at-ornans", "An ordinary provincial funeral receives the monumental scale of history painting.", "Why are ordinary lives worth remembering?"],
  [29, "The Angelus", "Jean-François Millet", "1857–1859", "Realism", "the-angelus", "Two agricultural workers interrupt their labor for a moment of prayer.", "What moments bring stillness to your daily life?"],
  [30, "The Third-Class Carriage", "Honoré Daumier", "c. 1862–1864", "Realism", "third-class-carriage", "Everyday passengers reveal the quiet realities of social inequality.", "What stories might strangers around you carry?"],

  // IMPRESSIONISM
  [31, "Impression, Sunrise", "Claude Monet", "1872", "Impressionism", "impression-sunrise", "Loose brushstrokes capture the changing atmosphere of a harbor at sunrise.", "What fleeting moment would you like to preserve?"],
  [32, "Woman with a Parasol", "Claude Monet", "1875", "Impressionism", "woman-with-a-parasol", "Wind, sunlight and movement transform an ordinary family outing.", "Which simple memory brings you happiness?"],
    [33, "Water Lilies", "Claude Monet", "1906", "Impressionism", "water-lilies", "Reflections and floating flowers dissolve the boundaries between water and sky.", "Where do you find a sense of peace?"],
  [34, "Bal du moulin de la Galette", "Pierre-Auguste Renoir", "1876", "Impressionism", "moulin-de-la-galette", "Dappled sunlight illuminates a lively Parisian social gathering.", "When do you feel most connected to others?"],
  [35, "The Ballet Class", "Edgar Degas", "1870s", "Impressionism", "ballet-class", "Dancers rehearse, revealing the discipline behind graceful performance.", "What unseen effort lies behind something you admire?"],

  // POST-IMPRESSIONISM
  [36, "The Starry Night", "Vincent van Gogh", "1889", "Post-Impressionism", "starry-night", "A swirling night sky transforms a landscape into an emotional vision.", "If your emotions were a landscape, what would it look like?"],
  [37, "Almond Blossom", "Vincent van Gogh", "1890", "Post-Impressionism", "almond-blossom", "Delicate blossoms against a blue sky symbolize new life and beginnings.", "What new beginning are you hoping for?"],
  [38, "Café Terrace at Night", "Vincent van Gogh", "1888", "Post-Impressionism", "cafe-terrace", "Warm artificial light contrasts with the deep blue of the evening sky.", "Which place makes you feel at home?"],
  [39, "A Sunday Afternoon on the Island of La Grande Jatte", "Georges Seurat", "1884–1886", "Post-Impressionism", "sunday-afternoon", "Small points of color construct a carefully ordered scene of modern leisure.", "How do small details shape your experience of the whole?"],
  [40, "The Card Players", "Paul Cézanne", "1890–1895", "Post-Impressionism", "card-players", "Quiet concentration gives an ordinary game a sense of permanence.", "What activity allows you to forget the passage of time?"],

  // PRE-RAPHAELITE TRADITION
  [41, "The Soul of the Rose", "John William Waterhouse", "1908", "Pre-Raphaelite Tradition", "soul-of-the-rose", "A woman pauses to inhale the fragrance of a rose in a moment of intimate contemplation.", "What small pleasure makes you feel present?"],
  [42, "Ophelia", "John Everett Millais", "1851–1852", "Pre-Raphaelite Tradition", "ophelia", "Inspired by Shakespeare, the painting places tragedy within a richly detailed natural setting.", "Can something be beautiful and heartbreaking at the same time?"],
  [43, "The Lady of Shalott", "John William Waterhouse", "1888", "Pre-Raphaelite Tradition", "lady-of-shalott", "A literary heroine leaves her isolation to confront an uncertain destiny.", "What would you risk to experience freedom?"],
  [44, "The Awakening Conscience", "William Holman Hunt", "1853", "Pre-Raphaelite Tradition", "awakening-conscience", "An intimate interior becomes the setting for a moment of moral realization.", "Have you ever suddenly understood something about yourself?"],
  [45, "Proserpine", "Dante Gabriel Rossetti", "1874", "Pre-Raphaelite Tradition", "proserpine", "A mythological figure embodies longing, captivity and divided belonging.", "What does it mean to belong somewhere?"],

  // SYMBOLISM
  [46, "The Scream", "Edvard Munch", "1893", "Symbolism", "the-scream", "Distorted forms and intense colors express profound existential anxiety.", "What emotion would you express without words?"],
  [47, "The Cyclops", "Odilon Redon", "c. 1914", "Symbolism", "the-cyclops", "A mythological creature appears within a strange and dreamlike landscape.", "What hidden worlds exist in your imagination?"],
  [48, "Isle of the Dead", "Arnold Böcklin", "1880–1886", "Symbolism", "isle-of-the-dead", "A mysterious island evokes silence, mortality and the unknown.", "How do you imagine the things you cannot understand?"],
  [49, "The Apparition", "Gustave Moreau", "c. 1876", "Symbolism", "the-apparition", "An elaborate biblical vision blurs the boundaries between reality and imagination.", "What image or dream has stayed in your memory?"],
  [50, "The Wounded Angel", "Hugo Simberg", "1903", "Symbolism", "wounded-angel", "Two boys carry an injured angel through a quiet landscape.", "What does vulnerability mean to you?"],

  // ART NOUVEAU
  [51, "The Kiss", "Gustav Klimt", "1907–1908", "Art Nouveau", "the-kiss", "Gold and decorative patterns surround an intimate embrace.", "What does emotional intimacy look like to you?"],
  [52, "Judith I", "Gustav Klimt", "1901", "Art Nouveau", "judith", "A biblical heroine is reimagined through sensuality, ornament and power.", "How do you define personal strength?"],
  [53, "The Tree of Life (Study)", "Gustav Klimt", "1910–1911", "Art Nouveau", "tree-of-life", "A preparatory design for the Stoclet Frieze, where spiraling branches suggest growth, continuity and interconnected existence.", "What experiences have shaped your growth?"],
  [54, "The Seasons", "Alphonse Mucha", "1896", "Art Nouveau", "the-seasons", "Four feminine figures personify the changing moods of the natural year.", "Which season best reflects your current state of mind?"],
  [55, "The Arts", "Alphonse Mucha", "1898", "Art Nouveau", "the-arts", "Decorative figures personify different forms of artistic expression.", "Which form of art speaks most deeply to you?"],

  // EXPRESSIONISM
  [56, "Blue Horse I", "Franz Marc", "1911", "Expressionism", "blue-horse", "An intensely colored animal expresses a spiritual relationship with nature.", "Which color best represents your inner world?"],
  [57, "The Tower of Blue Horses", "Franz Marc", "1913", "Expressionism", "tower-of-blue-horses", "Stacked animal forms and vibrant colors create a vision of spiritual harmony.", "What does harmony mean to you?"],
  [58, "Street, Berlin", "Ernst Ludwig Kirchner", "1913", "Expressionism", "street-berlin", "Angular figures and striking colors evoke the tension of modern urban life.", "How does your environment affect your emotions?"],
  [59, "The Large Blue Horses", "Franz Marc", "1911", "Expressionism", "large-blue-horses", "Blue horses merge with rhythmic natural forms in an expressive landscape.", "When do you feel most connected to nature?"],
  [60, "The Fate of the Animals", "Franz Marc", "1913", "Expressionism", "fate-of-the-animals", "Fragmented forms and intense colors evoke a world in turmoil.", "How do you find balance when everything feels chaotic?"]
].map(([id, title, artist, year, movement, filename, description, question]) => ({
  id,
  title,
  artist,
  year,
  movement,
  image: filename === "soul-of-the-rose"
    ? "/soul-of-the-rose.jpg"
    : `/artworks/${filename}.jpg`,
  description,
  question
}));

export { artworks };
export default artworks;
