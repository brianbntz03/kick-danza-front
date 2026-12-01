import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3004',
});
export const publicUrl = process.env.PUBLIC_URL;  