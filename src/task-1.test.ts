import {
  filterByGenre,
  GENRE_EMOJI,
  sortMovies,
  toCard,
  type Movie,
} from "./task-1.js";

export const movies: Movie[] = [
  {
    id: 1,
    title: "Pulp Fiction",
    year: "1994",
    rating: 8.9,
    genre: "drama",
    director: "Quentin Tarantino",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
  },
  {
    id: 2,
    title: "Superbad",
    year: "2007",
    rating: 7.6,
    genre: "comedy",
    director: "Greg Mottola",
    description:
      "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.",
  },
  {
    id: 3,
    title: "Mad Max: Fury Road",
    year: "2015",
    rating: 8.1,
    genre: "action",
    director: "George Miller",
    description:
      "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.",
  },
  {
    id: 4,
    title: "Get Out",
    year: "2017",
    rating: 7.7,
    genre: "horror",
    director: "Jordan Peele",
    // description пропущен специально для теста опциональности
  },
  {
    id: 5,
    title: "Blade Runner 2049",
    year: "2017",
    rating: 8.0,
    genre: "comedy",
    description:
      "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
  },
];

//console.log(filterByGenre(movies, "action"));

console.log(sortMovies(movies, "rating"));

//console.log(toCard(movies[0]!))

console.log(GENRE_EMOJI["comedy"]);
