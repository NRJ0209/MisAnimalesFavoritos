import { Stack, Typography } from '@mui/material'
import Ficha from './components/Ficha'

// Importamos las imágenes desde la carpeta assets
import catImg from './assets/cat-4189697_640.jpg'
import dogImg from './assets/dog.jpg'
import birdImg from './assets/bird.jpg'
import turtleImg from './assets/turtle.jpg'

function App() {
  const animals = [
    {
      id: 0,
      animal: 'gato',
      atribute: 'chiquitito',
      imageUrl: catImg,
      imageSize: 150,
      description: 'Gatito',
    },
    {
      id: 1,
      animal: 'perro',
      atribute: 'fiel',
      imageUrl: dogImg,
      imageSize: 150,
      description: 'Perrito',
    },
    {
      id: 2,
      animal: 'loro',
      atribute: 'hablador',
      imageUrl: birdImg,
      imageSize: 150,
      description: 'Loro',
    },
    {
      id: 3,
      animal: 'tortuga',
      atribute: 'lenta',
      imageUrl: turtleImg,
      imageSize: 150,
      description: 'Tortuga',
    },
  ]

  return (
    <Stack
      direction="column"
      alignItems="center"
      spacing={4}
      sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', p: 4 }}
    >
      <Typography variant="h4" sx={{ color: '#333', textAlign: 'center' }}>
        🐾 Mis Animales Favoritos 🐾
      </Typography>

      <Stack
        direction="row"
        spacing={3}
        flexWrap="wrap"
        justifyContent="center"
        alignItems="center"
      >
        {animals.map((animal) => (
          <Ficha
            key={animal.id}
            animal={animal.animal}
            atribute={animal.atribute}
            imageUrl={animal.imageUrl}
            imageSize={animal.imageSize}
            description={animal.description}
          />
        ))}
      </Stack>
    </Stack>
  )
}

export default App
