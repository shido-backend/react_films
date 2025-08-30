export interface Country {
    id: number;
    country: string;
  }
  
  export interface Genre {
    id: number;
    genre: string;
  }
  
  export interface FiltersResponse {
    genres: Genre[];
    countries: Country[];
  }
  
  export interface FilmCountry {
    country: string;
    id?: number;
  }
  
  export interface FilmGenre {
    genre: string;
    id?: number;
  }
  
  export interface Film {
    kinopoiskId: number;
    imdbId?: string;
    nameRu?: string;
    nameEn?: string;
    nameOriginal?: string;
    countries: FilmCountry[];
    genres: FilmGenre[];
    ratingKinopoisk?: number;
    ratingImdb?: number;
    year: number;
    type: string;
    posterUrl: string;
    posterUrlPreview: string;
  }
  
  export interface FilmsResponse {
    total: number;
    totalPages: number;
    items: Film[];
  }