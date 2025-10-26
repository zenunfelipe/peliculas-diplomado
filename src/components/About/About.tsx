import { 
  Container, 
  Typography, 
  Box,
  Card,
  CardContent,
  Grid
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

function About() {
  const movies = [
    'El elixir de la inmortalidad (2025)',
    'La mano que mece la cuna (2025)',
    'Los Cretinos (2025)',
    'La princesa perdida (2025)',
    'Culpa nuestra (2025)',
    'Teléfono negro 2 (2025)',
    'Furioza 2 (2025)',
    'Una casa de dinamita (2025)',
    'la astronauta (2025)',
    'Los Extraños: Capítulo 2 (2025)'
  ]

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
        Sobre Nosotros
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Card 
          sx={{ 
            maxWidth: 900,
            bgcolor: "#121212",
            color: "#fff",
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.5)",
          }}
        >
          <CardContent sx={{ px: 4, py: 4 }}>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 3, lineHeight: 1.8 }}>
              En esta era digital, donde todo está a un clic de distancia, las plataformas de streaming se han apoderado de la industria del entretenimiento. Con una gran cantidad de opciones disponibles, elegir la correcta puede resultar abrumador. Sin embargo, hay una plataforma que se destaca del resto: Pelicul-APP.
            </Typography>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 2 }}>
              ¿Qué significa Pelicul-APP?
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 3, lineHeight: 1.8 }}>
              Pelicul-APP es un renombrado sitio web enlazado a un verdadero gran banco de peliculas y series completamente gratis. A diferencia de otros portales web enlazados a sitios de streaming, donde la mayoría exige una cuota de suscripción o cobros por peliculas, Pelicul-APP te permite visualizar todo su contenido favorito sin cargos ocultos.
            </Typography>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 2 }}>
              ¿Por qué elegir Pelicul-APP?
            </Typography>
            
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <StarIcon sx={{ color: '#e2fc20' }} />
              Amplia biblioteca:
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 2, lineHeight: 1.8 }}>
              Pelicul-APP cuenta con una amplia biblioteca de películas de todos los géneros, lo que garantiza que haya algo para que todos los cinéfilos disfruten.
            </Typography>

            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <StarIcon sx={{ color: '#e2fc20' }} />
              Interfaz fácil de usar:
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 2, lineHeight: 1.8 }}>
              Una de las características destacadas de Pelicul-APP es su interfaz fácil de usar. El sitio web es fácil de navegar, con una barra de búsqueda que te permite encontrar rápidamente el contenido que estás buscando. Además, Pelicul-APP clasifica su contenido, lo que te facilita la exploración de nuevas peliculas y series.
            </Typography>

            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <StarIcon sx={{ color: '#e2fc20' }} />
              Transmisión de alta calidad:
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 2, lineHeight: 1.8 }}>
              Despídete de interminables tiempos de carga y de visualización mediante calidad de video horrible. Pelicul-APP ofrece transmisión de alta calidad, cuyos niveles te garantizan que tengas la mejor experiencia de visualización posible: ya sea que estés mirando en tu ordenador portátil, tableta o teléfono inteligente, Pelicul-APP ofrece videos nítidos y claros en todo momento.
            </Typography>

            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <StarIcon sx={{ color: '#e2fc20' }} />
              Sin anuncios:
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 3, lineHeight: 1.8 }}>
              No hay nada más molesto que ser interrumpido por anuncios cuando intentas disfrutar de una pelicula. Con Pelicul-APP, puedes decir adiós a los molestos anuncios y disfrutar de una transmisión ininterrumpida.
            </Typography>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 2 }}>
              Esta vez te presentamos cómo ver películas en Pelicul-APP
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 1, lineHeight: 1.8 }}>
              Ver películas o series en Pelicul-APP es muy fácil:
            </Typography>

            <Box component="ol" sx={{ color: '#bdbdbd', mb: 3, pl: 2 }}>
              <Box component="li" sx={{ mb: 1 }}>
                <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                  Visita el sitio web: simplemente visita el sitio web de Pelicul-APP a través de tu dispositivo favorito.
                </Typography>
              </Box>
              <Box component="li" sx={{ mb: 1 }}>
                <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                  Utiliza la barra de búsqueda para encontrar los títulos de las películas o series que necesites ver.
                </Typography>
              </Box>
              <Box component="li" sx={{ mb: 1 }}>
                <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                  Haz clic y disfruta: Haz clic sobre el título del contenido que escojas y listo, solamente tienes que escogerlo y disfrutar del contenido.
                </Typography>
              </Box>
            </Box>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 2 }}>
              ¿Pelicul-APP es legal?
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 3, lineHeight: 1.8 }}>
              Hay que tener en cuenta que Pelicul-APP se encuentra en una zona gris en relación a la legalidad. Esto se debe a que, el sitio web como tal no tiene contenido pero incluye enlaces hacia sitios web de terceros donde los usuarios pueden ver series y películas gratis. Por eso, se recomienda utilizar una VPN antes de entrar a Pelicul-APP para proteger su privacidad en Internet.
            </Typography>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 2 }}>
              Conclusión
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 4, lineHeight: 1.8 }}>
              En conclusión, Pelicul-APP ofrece a los cinéfilos una experiencia de streaming excelente, ya que tiene una gran biblioteca y una interfaz sencilla de utilizar, soporta streaming en alta calidad y no tiene publicidad. Pelicul-APP realmente se diferencia de otros servicios de streaming. Entonces, ¿por qué esperar? Visita Pelicul-APP ahora mismo y empieza a disfrutar de tus series y películas favoritas.
            </Typography>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 3 }}>
              Preguntas que se hacen con frecuencia en relación con Pelicul-APP
            </Typography>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                    ¿Es Pelicul-APP una plataforma segura para ver películas?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#bdbdbd', lineHeight: 1.6 }}>
                    Por lo general sí, pero nunca está de más tomar precauciones como el uso de una VPN, un bloqueador de anuncios o el simple hecho de no pulsar enlaces raros e incluso se aconseja no descargar nada de la web de Pelicul-APP
                  </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                    ¿Hay que registrarse para ver algo en Pelicul-APP?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#bdbdbd', lineHeight: 1.6 }}>
                    No, uno de los grandes atractivos de Pelicul-APP es que no hay que registrarse para acceder al contenido.
                  </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                    ¿Pelicul-APP tiene subtítulos?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#bdbdbd', lineHeight: 1.6 }}>
                    Sí, la mayoría de películas o series tienen subtítulos en español, a veces en otros idiomas. Se puede cambiar también el idioma de audio en algunas opciones
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                    ¿Dónde puedo buscar el actual dominio de Pelicul-APP?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#bdbdbd', lineHeight: 1.6 }}>
                    Puedes buscarlo en Reddit, en canales de Telegram o buscar en motores de búsqueda confiables. No entres a través de enlaces patrocinados que pueden llevar a lugares falsos
                  </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                    ¿Qué sucede si Pelicul-APP no funciona?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#bdbdbd', lineHeight: 1.6 }}>
                    Hay contenidos similares como Pelisplus, Gnula, Cliver o Repelis. Cada uno tiene su enfoque y su catálogo de contenidos.
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Typography variant="h5" sx={{ color: '#e2fc20', fontWeight: 'bold', mb: 2 }}>
              ¿Cuales son las últimas películas para ver en Pelicul-APP?
            </Typography>
            <Typography variant="body1" sx={{ color: '#bdbdbd', mb: 2, lineHeight: 1.8 }}>
              Esta es una de las últimas listas de películas actualizadas:
            </Typography>

            <Grid container spacing={1}>
              {movies.map((pelicula, index) => (
                <Grid size={{ xs: 12, sm: 6 }} key={index}>
                  <Typography variant="body2" sx={{ color: '#bdbdbd', display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <StarIcon sx={{ color: '#e2fc20', fontSize: 16 }} />
                    {pelicula}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

export default About;