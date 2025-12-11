import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1', // Base de la API de Platzi :contentReference[oaicite:6]{index=6}
  headers: {
    'Content-Type': 'application/json',
  },
})

