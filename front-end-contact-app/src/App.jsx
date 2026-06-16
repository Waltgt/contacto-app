import { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Alert,
  Stack,
} from '@mui/material'

const RAZONES = ['Información', 'Queja', 'Soporte', 'Ventas', 'Otro']

const estadoInicial = {
  nombre: '',
  apellido: '',
  correo: '',
  razon: '',
  mensaje: '',
}

function App() {
  const [form, setForm] = useState(estadoInicial)
  const [alerta, setAlerta] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'mensaje' && value.length > 500) return
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setAlerta(null)
    try {
      const res = await fetch('http://localhost:5000/contactos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Error del servidor')
      const data = await res.json()
      setAlerta({ tipo: 'success', texto: `Contacto enviado con ID: ${data.id}` })
      setForm(estadoInicial)
    } catch {
      setAlerta({ tipo: 'error', texto: 'No se pudo conectar con el servidor.' })
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h4" gutterBottom>
        Formulario de Contacto
      </Typography>

      {alerta && (
        <Alert severity={alerta.tipo} sx={{ mb: 2 }}>
          {alerta.texto}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            label="Apellido"
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            label="Correo electrónico"
            name="correo"
            type="email"
            value={form.correo}
            onChange={handleChange}
            required
            fullWidth
          />

          <FormControl fullWidth required>
            <InputLabel>Razón de contacto</InputLabel>
            <Select
              name="razon"
              value={form.razon}
              label="Razón de contacto"
              onChange={handleChange}
            >
              {RAZONES.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            label="Mensaje"
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            required
            fullWidth
            multiline
            rows={4}
            helperText={`${form.mensaje.length}/500`}
          />

          <Button type="submit" variant="contained" fullWidth>
            Enviar
          </Button>
        </Stack>
      </Box>
    </Container>
  )
}

export default App
