interface Movie {
  id: number;
  title: string;
  year: string;
  rating: number;
  genre: Genre;
  description?: string;
  director?: string;
}

const genres = ["comedy", "drama", "action", "horror", "sci-fi"] as const;

type Genre = (typeof genres)[number];

type SortBy = "year" | "rating" | "title";

type MovieCard = Pick<Movie, "id" | "title" | "year" | "rating">;
type MovieFull = Readonly<Movie>;

function filterByGenre(movies: Movie[], genre: Genre): Movie[] {
  return movies.filter((movie) => movie.genre === genre);
}

function sortMovies(movies: Movie[], by: SortBy): Movie[] {
  switch (by) {
    case "rating":
      return movies.toSorted((a, b) => b.rating - a.rating);
    case "year":
      return movies.toSorted((a, b) => parseInt(b.year) - parseInt(a.year));
    case "title":
      return movies.toSorted((a, b) => a.title.localeCompare(b.title));
    default:
      const _exhaustiveCheck: never = by;
      return _exhaustiveCheck;
  }
}

function toCard({ id, title, rating, year }: Movie): MovieCard {
  return { id, title, rating, year };
}

type GenreEmoji = {
  [K in Genre]: string;
};

const GENRE_EMOJI: GenreEmoji = {
  action: "💥",
  comedy: "😂",
  drama: "🎭",
  horror: "🧟",
  "sci-fi": "👽",
};

export type { Movie, Genre, SortBy, MovieCard, MovieFull };
export { filterByGenre, sortMovies, toCard, GENRE_EMOJI };
