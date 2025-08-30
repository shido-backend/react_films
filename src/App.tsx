import React, { useState, useEffect, useCallback } from 'react';
import { Container, Grid, Typography, Pagination, ThemeProvider } from '@mui/material';
import axios from 'axios';
import { FilmsResponse } from './types';
import Filters from './components/Filters';
import FilmCard from './components/FilmCard';
import { theme } from './theme';

const App: React.FC = () => {
  const [films, setFilms] = useState<FilmsResponse['items']>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  // Сохраняем текущие фильтры в состоянии
  const [currentFilters, setCurrentFilters] = useState({
    country: null as number | null,
    genre: null as number | null,
    order: 'RATING',
    type: 'ALL',
    ratingRange: [0, 10] as [number, number],
    yearRange: [1900, new Date().getFullYear()] as [number, number],
    keyword: '',
  });

  const fetchFilms = useCallback(async (filters: typeof currentFilters, pageNum: number) => {
    try {
      const params = {
        countries: filters.country ?? undefined,
        genres: filters.genre ?? undefined,
        order: filters.order,
        type: filters.type,
        ratingFrom: filters.ratingRange[0],
        ratingTo: filters.ratingRange[1],
        yearFrom: filters.yearRange[0],
        yearTo: filters.yearRange[1],
        keyword: filters.keyword || undefined,
        page: pageNum,
      };
      const response = await axios.get<FilmsResponse>('http://localhost:8000/api/films', { params });
      setFilms(response.data.items);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Ошибка при загрузке фильмов:', error);
    }
  }, []);

  // Загружаем фильмы при изменении страницы с текущими фильтрами
  useEffect(() => {
    fetchFilms(currentFilters, page);
  }, [fetchFilms, currentFilters, page]);

  const handleSearch = useCallback((filters: typeof currentFilters) => {
    // Обновляем фильтры и сбрасываем страницу на первую
    setCurrentFilters(filters);
    setPage(1);
  }, []);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Поиск фильмов
        </Typography>

        <Filters onSearch={handleSearch} />

        <Grid container spacing={2}>
          {films.map((film) => (
            <Grid item xs={12} sm={6} md={3} lg={2.4} key={film.kinopoiskId}>
              <FilmCard film={film} />
            </Grid>
          ))}
        </Grid>

        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
        />
      </Container>
    </ThemeProvider>
  );
};
export default App;