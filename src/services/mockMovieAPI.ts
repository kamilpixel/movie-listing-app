import type { IMovieItem } from '@/types/movie';

interface MovieResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: IMovieItem[];
}

let allMovies: IMovieItem[] = [];

// Load mock data from sample.json
async function initializeMockData() {
  if (allMovies.length === 0) {
    try {
      const response = await fetch('/sample.json');
      const data = await response.json();
      allMovies = data.data;
    } catch (error) {
      console.error('Error loading mock data:', error);
    }
  }
}

// Helper function to filter movies by title
function filterMoviesByTitle(movies: IMovieItem[], title: string): IMovieItem[] {
  if (!title) return movies;
  return movies.filter(movie =>
    movie.Title.toLowerCase().includes(title.toLowerCase())
  );
}

// Get all movies with pagination
export async function getMovies(page: number = 1, perPage: number = 10): Promise<MovieResponse> {
  await initializeMockData();

  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedData = allMovies.slice(startIndex, endIndex);

  return {
    page,
    per_page: perPage,
    total: allMovies.length,
    total_pages: Math.ceil(allMovies.length / perPage),
    data: paginatedData,
  };
}

// Search movies by title with pagination
export async function searchMovies(
  title: string,
  page: number = 1,
  perPage: number = 10
): Promise<MovieResponse> {
  await initializeMockData();

  const filtered = filterMoviesByTitle(allMovies, title);
  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedData = filtered.slice(startIndex, endIndex);

  return {
    page,
    per_page: perPage,
    total: filtered.length,
    total_pages: Math.ceil(filtered.length / perPage),
    data: paginatedData,
  };
}
