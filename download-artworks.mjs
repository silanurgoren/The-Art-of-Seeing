import { mkdir, writeFile, access, readFile } from 'node:fs/promises'

const paintings = [
  // Renaissance
  ['Primavera (Botticelli)', 'primavera'],
  ['Mona Lisa', 'mona-lisa'],
  ['The Last Supper (Leonardo)', 'last-supper'],
  ['The School of Athens', 'school-of-athens'],

  // Baroque
  ['Narcissus (Caravaggio)', 'narcissus'],
  ['Las Meninas', 'las-meninas'],
  ['The Night Watch', 'night-watch'],
  ['The Calling of Saint Matthew', 'calling-of-saint-matthew'],

  // Rococo
  ['The Swing (Fragonard)', 'the-swing'],
  ['The Stolen Kiss (Fragonard)', 'stolen-kiss'],
  ['The Embarkation for Cythera', 'cythera'],
  ['The Toilet of Venus (Boucher)', 'toilet-of-venus'],
  ['The Love Letter (Fragonard)', 'love-letter'],

  // Neoclassicism
  ['The Death of Marat', 'death-of-marat'],
  ['Oath of the Horatii', 'oath-of-the-horatii'],
  ['The Death of Socrates', 'death-of-socrates'],
  ['Napoleon Crossing the Alps', 'napoleon-crossing'],
  ['Grande Odalisque', 'grande-odalisque'],

  // Romanticism
  ['The Great Day of His Wrath', 'great-day-of-his-wrath'],
  ['Liberty Leading the People', 'liberty-leading'],
  ['The Raft of the Medusa', 'raft-of-the-medusa'],
  ['The Monk by the Sea', 'monk-by-the-sea'],

  // Realism
  ['The Gleaners', 'the-gleaners'],
  ['The Stone Breakers', 'stone-breakers'],
  ['A Burial at Ornans', 'burial-at-ornans'],
  ['The Angelus (painting)', 'the-angelus'],
  ['The Third-Class Carriage', 'third-class-carriage'],

  // Impressionism
  ['Woman with a Parasol – Madame Monet and Her Son', 'woman-with-a-parasol'],
  ['Water Lilies (Monet series)', 'water-lilies'],
  ['Bal du moulin de la Galette', 'moulin-de-la-galette'],
  ['The Ballet Class (Degas)', 'ballet-class'],

  // Post-Impressionism
  ['Almond Blossoms', 'almond-blossom'],
  ['Café Terrace at Night', 'cafe-terrace'],
  ['A Sunday Afternoon on the Island of La Grande Jatte', 'sunday-afternoon'],
  ['The Card Players', 'card-players'],

  // Pre-Raphaelite Tradition
  ['Ophelia (painting)', 'ophelia'],
  ['The Lady of Shalott (painting)', 'lady-of-shalott'],
  ['The Awakening Conscience', 'awakening-conscience'],
  ['Proserpine (Rossetti)', 'proserpine'],

  // Symbolism
  ['The Scream', 'the-scream'],
  ['The Cyclops (Redon)', 'the-cyclops'],
  ['Isle of the Dead (painting)', 'isle-of-the-dead'],
  ['The Apparition (Moreau)', 'the-apparition'],
  ['The Wounded Angel', 'wounded-angel'],

  // Art Nouveau
  ['The Kiss (Klimt)', 'the-kiss'],
  ['Judith and the Head of Holofernes', 'judith'],
  ['The Tree of Life, Stoclet Frieze', 'tree-of-life'],
  ['The Seasons (Mucha)', 'the-seasons'],
  ['The Arts (Mucha)', 'the-arts'],

  // Expressionism
  ['Blue Horse I', 'blue-horse'],
  ['The Tower of Blue Horses', 'tower-of-blue-horses'],
  ['Street, Berlin', 'street-berlin'],
  ['The Large Blue Horses', 'large-blue-horses'],
  ['The Fate of the Animals', 'fate-of-the-animals']
]

const headers = {
  'User-Agent': 'TheArtOfSeeing/1.0 (Educational art project)'
}

const sources = JSON.parse(
  await readFile('artwork-sources.json', 'utf8')
)
const failed = []

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function getJSON(api, params) {
  const response = await fetch(
    `${api}?${new URLSearchParams(params)}`,
    { headers }
  )

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response.json()
}

async function downloadArtwork(title, filename) {
  const wiki = await getJSON(
    'https://en.wikipedia.org/w/api.php',
    {
      action: 'query',
      titles: title,
      redirects: '1',
      prop: 'pageimages',
      piprop: 'name',
      pilicense: 'free',
      format: 'json'
    }
  )

  const page = Object.values(wiki.query.pages)[0]

  if (!page.pageimage) {
    throw new Error('No free image found')
  }

  const commons = await getJSON(
    'https://commons.wikimedia.org/w/api.php',
    {
      action: 'query',
      titles: `File:${page.pageimage}`,
      prop: 'imageinfo',
      iiprop: 'url|extmetadata',
      iiurlwidth: '1600',
      format: 'json'
    }
  )

  const file = Object.values(commons.query.pages)[0]
  const info = file.imageinfo?.[0]

  if (!info) {
    throw new Error('Image not found')
  }

  const license =
    info.extmetadata?.LicenseShortName?.value || ''

  if (!/public domain|cc0/i.test(license)) {
    throw new Error(`License requires review: ${license}`)
  }

  const path = `public/artworks/${filename}.jpg`

  const exists = await access(path)
    .then(() => true)
    .catch(() => false)

  if (!exists) {
    const response = await fetch(
      info.thumburl || info.url,
      { headers }
    )

    if (!response.ok) {
      throw new Error(`Download error: ${response.status}`)
    }

    if (!response.headers.get('content-type')?.includes('image/jpeg')) {
      throw new Error('Image is not JPEG')
    }

    await writeFile(
      path,
      Buffer.from(await response.arrayBuffer())
    )
  }

  sources.push({
    title,
    filename: `${filename}.jpg`,
    license,
    source: info.descriptionurl,
    alreadyExisted: exists
  })

  console.log(`SUCCESS: ${title}`)
}

async function main() {
  await mkdir('public/artworks', { recursive: true })

   for (const [title, filename] of paintings) {
  if (sources.some(item => item.filename === `${filename}.jpg`)) {
    continue
  }
    try {
      await downloadArtwork(title, filename)
    } catch (error) {
      failed.push({
        title,
        filename,
        reason: error.message
      })

      console.log(`SKIPPED: ${title} - ${error.message}`)

if (error.message.includes('429')) {
  console.log('Rate limit reached. Stopping downloads.')
  break
}
    }

    await wait(15000)
  }

  await writeFile(
    'artwork-sources.json',
    JSON.stringify(sources, null, 2)
  )

  await writeFile(
    'failed-artworks.json',
    JSON.stringify(failed, null, 2)
  )

  console.log('\nDOWNLOAD COMPLETE')
  console.log(`Successful: ${sources.length}`)
  console.log(`Skipped: ${failed.length}`)
}

main().catch(console.error)