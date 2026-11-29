import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api-projeto-integrador.vercel.app/', // Substitua pela URL da sua API
});

export default api;