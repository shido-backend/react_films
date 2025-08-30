import React, { useState, useEffect } from 'react';
import {
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Slider,
  Button,
  Typography,
  SelectChangeEvent,
  Box,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  IconButton,
  Divider
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Clear as ClearIcon
} from '@mui/icons-material';
import axios from 'axios';
import { FiltersResponse, Country, Genre } from '../types';

interface FiltersProps {
  onSearch: (filters: {
    country: number | null;
    genre: number | null;
    order: string;
    type: string;
    ratingRange: [number, number];
    yearRange: [number, number];
    keyword: string;
  }) => void;
}

const Filters: React.FC<FiltersProps> = ({ onSearch }) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [order, setOrder] = useState('RATING');
  const [type, setType] = useState('ALL');
  const [ratingRange, setRatingRange] = useState<[number, number]>([0, 10]);
  const [yearRange, setYearRange] = useState<[number, number]>([1900, new Date().getFullYear()]);
  const [keyword, setKeyword] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const response = await axios.get<FiltersResponse>('http://localhost:8000/api/filters');
        setCountries(response.data.countries);
        setGenres(response.data.genres);
      } catch (error) {
        console.error('Ошибка при загрузке фильтров:', error);
      }
    };
    fetchFilters();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (keyword !== '') {
        handleSearch();
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [keyword]);

  const handleSearch = () => {
    onSearch({
      country: selectedCountry,
      genre: selectedGenre,
      order,
      type,
      ratingRange,
      yearRange,
      keyword,
    });
  };

  useEffect(() => {
    if (countries.length > 0 || genres.length > 0) {
      handleSearch();
    }
  }, [countries, genres]);

  const handleClear = () => {
    setSelectedCountry(null);
    setSelectedGenre(null);
    setOrder('RATING');
    setType('ALL');
    setRatingRange([0, 10]);
    setYearRange([1900, new Date().getFullYear()]);
    setKeyword('');

    setTimeout(() => {
      onSearch({
        country: null,
        genre: null,
        order: 'RATING',
        type: 'ALL',
        ratingRange: [0, 10],
        yearRange: [1900, new Date().getFullYear()],
        keyword: '',
      });
    }, 0);
  };

  const getSelectedCountryName = () => {
    return countries.find(c => c.id === selectedCountry)?.country || '';
  };

  const getSelectedGenreName = () => {
    return genres.find(g => g.id === selectedGenre)?.genre || '';
  };

  const hasActiveFilters = selectedCountry !== null || selectedGenre !== null || 
                          order !== 'RATING' || type !== 'ALL' ||
                          ratingRange[0] !== 0 || ratingRange[1] !== 10 ||
                          yearRange[0] !== 1900 || yearRange[1] !== new Date().getFullYear() ||
                          keyword !== '';

  return (
    <Box>
      {/* Поле поиска отдельно сверху */}
      <Paper elevation={2} sx={{ p: 2, mb: 2, backgroundColor: '#fafafa' }}>
        <TextField
          fullWidth
          size="small"
          label="Поиск"
          value={keyword}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKeyword(e.target.value)}
          placeholder="Введите название фильма..."
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
          }}
        />
      </Paper>

      <Paper elevation={2} sx={{ p: 2, mb: 4, backgroundColor: '#fafafa' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterListIcon color="primary" />
            <Typography variant="h6" fontWeight="bold">
              Фильтры
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            {hasActiveFilters && (
              <Button
                variant="outlined"
                size="small"
                startIcon={<ClearIcon />}
                onClick={handleClear}
                sx={{ borderRadius: 2 }}
              >
                Очистить
              </Button>
            )}
            <IconButton
              onClick={() => setExpanded(!expanded)}
              sx={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
            >
              <ExpandMoreIcon />
            </IconButton>
          </Box>
        </Box>

        {hasActiveFilters && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {selectedCountry !== null && (
              <Chip
                label={`Страна: ${getSelectedCountryName()}`}
                onDelete={() => {
                  setSelectedCountry(null);
                  setTimeout(handleSearch, 0);
                }}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {selectedGenre !== null && (
              <Chip
                label={`Жанр: ${getSelectedGenreName()}`}
                onDelete={() => {
                  setSelectedGenre(null);
                  setTimeout(handleSearch, 0);
                }}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {order !== 'RATING' && (
              <Chip
                label={`Сортировка: ${order}`}
                onDelete={() => {
                  setOrder('RATING');
                  setTimeout(handleSearch, 0);
                }}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {type !== 'ALL' && (
              <Chip
                label={`Тип: ${type}`}
                onDelete={() => {
                  setType('ALL');
                  setTimeout(handleSearch, 0);
                }}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {(ratingRange[0] !== 0 || ratingRange[1] !== 10) && (
              <Chip
                label={`Рейтинг: ${ratingRange[0]}-${ratingRange[1]}`}
                onDelete={() => {
                  setRatingRange([0, 10]);
                  setTimeout(handleSearch, 0);
                }}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {(yearRange[0] !== 1900 || yearRange[1] !== new Date().getFullYear()) && (
              <Chip
                label={`Год: ${yearRange[0]}-${yearRange[1]}`}
                onDelete={() => {
                  setYearRange([1900, new Date().getFullYear()]);
                  setTimeout(handleSearch, 0);
                }}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
          </Box>
        )}

        <Accordion expanded={expanded} sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
          <AccordionSummary sx={{ display: 'none' }} />
          <AccordionDetails sx={{ p: 0 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Страна</InputLabel>
                  <Select
                    value={selectedCountry !== null ? selectedCountry.toString() : ''}
                    onChange={(e: SelectChangeEvent) => {
                      setSelectedCountry(e.target.value ? Number(e.target.value) : null);
                      setTimeout(handleSearch, 0);
                    }}
                    label="Страна"
                  >
                    <MenuItem value="">Все страны</MenuItem>
                    {countries.map((c) => (
                      <MenuItem key={c.id} value={c.id.toString()}>{c.country}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Жанр</InputLabel>
                  <Select
                    value={selectedGenre !== null ? selectedGenre.toString() : ''}
                    onChange={(e: SelectChangeEvent) => {
                      setSelectedGenre(e.target.value ? Number(e.target.value) : null);
                      setTimeout(handleSearch, 0);
                    }}
                    label="Жанр"
                  >
                    <MenuItem value="">Все жанры</MenuItem>
                    {genres.map((g) => (
                      <MenuItem key={g.id} value={g.id.toString()}>{g.genre}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Сортировка</InputLabel>
                  <Select
                    value={order}
                    onChange={(e: SelectChangeEvent) => {
                      setOrder(e.target.value);
                      setTimeout(handleSearch, 0);
                    }}
                    label="Сортировка"
                  >
                    <MenuItem value="RATING">По рейтингу</MenuItem>
                    <MenuItem value="YEAR">По году</MenuItem>
                    <MenuItem value="NUM_VOTE">По количеству голосов</MenuItem>
                    <MenuItem value="NAME">По названию</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Тип</InputLabel>
                  <Select
                    value={type}
                    onChange={(e: SelectChangeEvent) => {
                      setType(e.target.value);
                      setTimeout(handleSearch, 0);
                    }}
                    label="Тип"
                  >
                    <MenuItem value="ALL">Все</MenuItem>
                    <MenuItem value="FILM">Фильм</MenuItem>
                    <MenuItem value="TV_SERIES">Сериал</MenuItem>
                    <MenuItem value="MINI_SERIES">Мини-сериал</MenuItem>
                    <MenuItem value="TV_SHOW">ТВ-шоу</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ px: 1 }}>
                  <Typography variant="body2" gutterBottom color="text.secondary">
                    Рейтинг: {ratingRange[0].toFixed(1)} - {ratingRange[1].toFixed(1)}
                  </Typography>
                  <Slider
                    value={ratingRange}
                    onChange={(_e, v) => setRatingRange(v as [number, number])}
                    onChangeCommitted={() => setTimeout(handleSearch, 0)}
                    min={0}
                    max={10}
                    step={0.1}
                    valueLabelDisplay="auto"
                    valueLabelFormat={(value) => value.toFixed(1)}
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ px: 1 }}>
                  <Typography variant="body2" gutterBottom color="text.secondary">
                    Год: {yearRange[0]} - {yearRange[1]}
                  </Typography>
                  <Slider
                    value={yearRange}
                    onChange={(_e, v) => setYearRange(v as [number, number])}
                    onChangeCommitted={() => setTimeout(handleSearch, 0)}
                    min={1900}
                    max={new Date().getFullYear()}
                    step={1}
                    valueLabelDisplay="auto"
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button
                variant="contained"
                onClick={handleSearch}
                startIcon={<SearchIcon />}
                sx={{ borderRadius: 2 }}
              >
                Применить фильтры
              </Button>
              <Button
                variant="outlined"
                onClick={handleClear}
                startIcon={<ClearIcon />}
                sx={{ borderRadius: 2 }}
              >
                Очистить все
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>
      </Paper>
    </Box>
  );
};

export default Filters;