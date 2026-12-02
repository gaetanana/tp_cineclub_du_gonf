// Le slug est l'identifiant lisible dans l'adresse de chaque fiche.
export type Film = {
  slug: string
  title: string
  year: number
  genre: string
  summary: string
}

export const films: Film[] = [
  {
    slug: 'matrix',
    title: 'Matrix',
    year: 1999,
    genre: 'Science-fiction',
    summary: 'Un pirate informatique découvre que le monde où il vit est une simulation. Morpheus lui propose de passer de l’autre côté.',
  },
  {
    slug: 'iron-man',
    title: 'Iron Man',
    year: 2008,
    genre: 'Super-héros',
    summary: 'Tony Stark construit une armure pour s’évader de captivité. De retour chez lui, il décide de lui donner une autre mission.',
  },
  {
    slug: 'interstellar',
    title: 'Interstellar',
    year: 2014,
    genre: 'Science-fiction',
    summary: 'Alors que les récoltes se raréfient sur Terre, un pilote rejoint une expédition au-delà de Saturne pour chercher un monde habitable.',
  },
  {
    slug: 'star-wars',
    title: 'Star Wars : Un nouvel espoir',
    year: 1977,
    genre: 'Science-fiction',
    summary: 'Deux droïdes entraînent Luke Skywalker loin de sa planète natale. Avec ses nouveaux alliés, il part secourir la princesse Leia.',
  },
  {
    slug: 'le-seigneur-des-anneaux',
    title: 'Le Seigneur des anneaux : La Communauté de l’anneau',
    year: 2001,
    genre: 'Fantasy',
    summary: 'Frodon quitte la Comté avec un anneau convoité par Sauron. Une communauté se forme pour l’accompagner sur la route du Mordor.',
  },
  {
    slug: 'mission-impossible',
    title: 'Mission : Impossible',
    year: 1996,
    genre: 'Espionnage',
    summary: 'Après une mission qui tourne au piège à Prague, Ethan Hunt est soupçonné de trahison. Il doit identifier la taupe pour se disculper.',
  },
]
