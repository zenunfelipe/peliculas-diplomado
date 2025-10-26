import { useState, useEffect } from 'react';

import {
  Card,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Grid,
  Container,
  Box,
  CircularProgress,
  Modal, 
  Icon,
  TextField
} from '@mui/material';

import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import StarIcon from '@mui/icons-material/Star';

interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

function Peliculas() {
  const [movies, setMovies] = useState<Movie[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
  const [slcMovie, setSlcMovie] = useState<Movie | null>(null);
  const [nameFilter, setNameFilter] = useState('');

  const handleClose = () => {
    setOpen(false);
    setSlcMovie(null);
  };

  // Configuración de la API de TMDB

  const API_KEY = '18d3058f1bc5e58ae164d2805f99f78b'; 
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

  const getMovies = async () => {
    try {
      setLoading(true); 
      
      const respuesta = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES&page=1`
      );
      
      if (!respuesta.ok) {
        throw new Error('Error al obtener las películas');
      }
      
      const data = await respuesta.json();
      
      setMovies(data.results);
      setError(''); 
      
    } catch (error) {
      setError('No pude cargar las películas. Revisa tu conexión.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies(); 
  }, []); 

  const mdlStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',

    width: { 
      xs: '90%',   
      sm: '70%',
      md: '600px'
    },

    maxHeight: { 
      xs: '80vh',
      sm: '70vh'
    },
    bgcolor: '#121212',
    color: '#fff',
    border: '2px solid #e2fc20',
    borderRadius: 3, 
    boxShadow: '0px 8px 32px rgba(0,0,0,0.8)',
    p: { 
      xs: 2, 
      sm: 3,
      md: 4
    },
    overflow: 'auto',
  };
  
  const showDetails = (movie: Movie) => {
    setSlcMovie(movie);
    setOpen(true);
  };

  const filteredMovies = movies.filter(m =>
    m.title.toLowerCase().includes(nameFilter.toLowerCase())
  );

  const searchMovies = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNameFilter(event.target.value);
  };  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="400px"
      >
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Cargando películas...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box textAlign="center">
          <Typography variant="h4" color="error" gutterBottom>
            ¡Oops! Algo salió mal
          </Typography>
          <Typography variant="body1" paragraph>
            {error}
          </Typography>
          <Button 
            variant="contained" 
            onClick={getMovies}
            sx={{ mt: 2 }}
          >
            Intentar de nuevo
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography 
        variant="h3" 
        component="h1" 
        gutterBottom 
        textAlign="center"
        sx={{
          color: '#e2fc20',
          fontWeight: 'bolder',
        }} 
        className='text-geom-regular'>
        Películas Disponibles
      </Typography>
      
      <Typography 
        variant="h6" 
        textAlign="center" 
        sx={{ 
          color: '#f1f1f1'
        }}
      >
        Aquí podrás encontrar todas nuestras películas disponibles en la plataforma.
      </Typography>

      <Box sx={{ mt: 4, mb: 3, display: 'flex', justifyContent: 'center' }}>
        <TextField
          variant="outlined"
          placeholder="Buscar películas por nombre..."
          value={nameFilter}
          onChange={searchMovies}
          sx={{
            width: { xs: '100%', sm: '400px' },
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#1a1a1a',
              color: '#fff',
              '& fieldset': {
                borderColor: '#e2fc20',
              },
              '&:hover fieldset': {
                borderColor: '#e2fc20',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#e2fc20',
              },
            },
            '& .MuiInputBase-input::placeholder': {
              color: '#bdbdbd',
              opacity: 1,
            },
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredMovies.length === 0 && nameFilter !== '' ? (
          <Grid size={12}>
            <Box textAlign="center" sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ color: '#bdbdbd' }}>
                No se encontraron películas con el nombre "{nameFilter}"
              </Typography>
              <Typography variant="body2" sx={{ color: '#bdbdbd', mt: 1 }}>
                Intenta con otro nombre o borra el filtro para ver todas las películas
              </Typography>
            </Box>
          </Grid>
        ) : (
          filteredMovies.map((m) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} key={m.id} marginTop={'50px'}>
            <Card 
              sx={{ 
                maxWidth: 360,
                bgcolor: "#121212",
                color: "#fff",
                borderRadius: 4,
                overflow: "hidden",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.5)",
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <CardMedia
                component="img"
                height="350"
                image={
                  m.poster_path 
                    ? `${IMAGE_BASE_URL}${m.poster_path}`
                    : '/placeholder-movie.jpg'
                }
                alt={m.title}
              />
              
              <CardContent 
                sx={{ 
                  px: 3, 
                  pb: 3,
                  flexGrow: 1,
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Typography 
                  variant="h6" 
                  component="h3"
                  sx={{ 
                    fontWeight: "bold",
                    marginBottom: '10px',
                    color: '#fff'
                  }}
                >
                  {m.title}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "gray",
                    mb: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <CalendarMonthIcon></CalendarMonthIcon> {new Date(m.release_date).getFullYear()} | <StarIcon></StarIcon> {m.vote_average.toFixed(1)}/10
                </Typography>

                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontWeight: "bold",
                    mb: 1
                  }}
                >
                  Sinopsis
                </Typography>
                
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "#bdbdbd",
                    mb: 2,
                    flexGrow: 1
                  }}
                >
                  {m.overview && m.overview.trim() !== ''
                    ? (m.overview.length > 150 
                        ? `${m.overview.substring(0, 150)}...` 
                        : m.overview)
                    : 'Sin descripción disponible'
                  }
                </Typography>
                
                <Box sx={{ mt: 'auto' }}>
                  <Button 
                    variant="contained"
                    onClick={() => showDetails(m)}
                    sx={{
                      mt: 2,
                      mb: 1,
                      bgcolor: "#e2fc20",
                      color: "#161616",
                      borderRadius: 2,
                      fontWeight: "bold",
                      textTransform: "none",
                      width: "100%",
                      "&:hover": { bgcolor: "#f0ff82ff" },
                    }}
                  >
                    Ver Detalles
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          ))
        )}
      </Grid>
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={mdlStyle}>
        <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
          {slcMovie ? `Película: ${slcMovie.title}` : 'Detalles de la película'}
        </Typography>
        
        {slcMovie && (
          <>
            <Typography variant="body2" sx={{ mb: 1, color: 'gray', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CalendarMonthIcon></CalendarMonthIcon> Año: {new Date(slcMovie.release_date).getFullYear()}
            </Typography>
            
            <Typography variant="body2" sx={{ mb: 2, color: 'gray', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <StarIcon></StarIcon> Calificación: {slcMovie.vote_average.toFixed(1)}/10
            </Typography>
            
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
              Sinopsis:
            </Typography>
            
            <Typography id="modal-modal-description" sx={{ mt: 1, color: 'gray' }}>
              {slcMovie.overview || 'Sin descripción disponible'}
            </Typography>
          </>
        )}
        
        <Button 
          onClick={handleClose} 
          variant="contained" 
          sx={{ 
            mt: 3, 
            bgcolor: '#e2fc20', 
            color: '#161616',
            '&:hover': { bgcolor: '#f0ff82ff' }
          }}
        >
          Cerrar
        </Button>
      </Box>
    </Modal>
    </Container>
  );
}

export default Peliculas;