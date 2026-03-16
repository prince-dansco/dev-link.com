import axios from 'axios';

const Api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL  || 'https://devlink-backend-com.onrender.com/api',
  withCredentials: true, 
});

export default Api;
