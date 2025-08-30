import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';
import { Film } from '../types';

interface FilmCardProps {
  film: Film;
}

const FilmCard: React.FC<FilmCardProps> = ({ film }) => {
  return (
    <Card sx={{ width: 230, minHeight: 450, maxHeight: 450, display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ position: 'relative', height: 300 }}>
        <CardMedia
          component="img"
          sx={{
            height: '100%',
            objectFit: 'contain',
            width: '100%',
            backgroundColor: '#f0f0f0',
          }}
          image={film.posterUrlPreview}
          alt={film.nameRu || film.nameOriginal || 'No title'}
        />

        {film.ratingKinopoisk && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              borderRadius: '4px',
              padding: '4px 8px',
              fontWeight: 'bold',
            }}
          >
            {film.ratingKinopoisk.toFixed(1)}
          </Box>
        )}
        
        {film.year && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              borderRadius: '4px',
              padding: '4px 8px',
            }}
          >
            {film.year}
          </Box>
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box>
          <Typography
            variant="h6"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              minHeight: '4.5em',
              lineHeight: '1.5em',
              textAlign: 'center',
            }}
            title={film.nameRu || film.nameOriginal || 'Без названия'}
          >
            {film.nameRu || film.nameOriginal || 'Без названия'}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
            title={film.genres.map(g => g.genre).join(', ') || 'N/A'}
          >
            Жанры: {film.genres.map(g => g.genre).join(', ') || 'N/A'}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
            title={film.countries.map(c => c.country).join(', ') || 'N/A'}
          >
            Страны: {film.countries.map(c => c.country).join(', ') || 'N/A'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default FilmCard;