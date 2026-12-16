
const BASE_URL = "https://api.themoviedb.org/3";

const TOKEN = process.env.EXPO_PUBLIC_TMDB_ACCESS_TOKEN;

const genreNames = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  18: "Drama",
  14: "Fantasy",
  27: "Horror",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller"
};

async function request(endpoint) {
  if (!TOKEN) {
    throw new Error("TMDB token is missing. Check your .env file.");
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`TMDB Error: ${response.status}`);
  }

  return response.json();
}

function formatMovie(movie) {
  return {
    id: String(movie.id),
    title: movie.title,
    year: movie.release_date?.slice(0, 4) || "Unknown",
    rating: movie.vote_average?.toFixed(1) || "N/A",
    genre:
      movie.genre_ids
        ?.map((id) => genreNames[id])
        .filter(Boolean)
        .join(", ") || "Movie",
    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null,
    description: movie.overview || "No description available."
  };
}

export async function getPopularMovies() {
  const data = await request("/movie/popular?language=en-US&page=1");

  return data.results.map(formatMovie);
}

export async function searchMovies(query) {
  const data = await request(
    `/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`
  );

  return data.results.map(formatMovie);
}

export async function getMovieDetails(movieId) {
  return request(
    `/movie/${movieId}?language=en-US&append_to_response=credits,videos`
  );
}

export async function getMovieCredits(movieId) {
  const data = await request(
    `/movie/${movieId}/credits?language=en-US`
  );

  return data.cast.slice(0, 10);
}
