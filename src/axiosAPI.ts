import axios from 'axios';

export const axiosAPI = axios.create({
  baseURL: 'https://restcountries.com/v2/',
});

