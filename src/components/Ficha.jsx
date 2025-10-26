import { useState } from 'react'
import { Card, CardContent, Typography, Stack, Avatar, Button } from '@mui/material'

function Ficha({ animal, atribute, imageUrl, imageSize, description }) {
  // Contador de rascaditas
  const [count, setCount] = useState(0)

  return (
    <Card
      sx={{
        width: 280,
        boxShadow: 3,
        borderRadius: 3,
        p: 2,
        textAlign: 'center',
      }}
    >
      <CardContent>
        <Stack spacing={2} alignItems="center">
          <Typography variant="h6" sx={{ color: '#f57c00' }}>
            {`Soy un ${animal} y soy ${atribute}`}
          </Typography>

          <Avatar
            src={imageUrl}
            alt={animal}
            sx={{ width: imageSize, height: imageSize }}
          />

          <Typography variant="body1">{description}</Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: '#f57c00',
              '&:hover': { backgroundColor: '#ef6c00' },
            }}
            onClick={() => setCount(count + 1)}
          >
            {`Me has acariciado ${count} veces`}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default Ficha

