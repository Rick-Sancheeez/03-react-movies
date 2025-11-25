import axios from 'axios';
import toast from 'react-hot-toast';

import type {Movie} from '../types/movie'; 

interface MovieHTTPResponse {
    results: Movie[];
}

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const url = 'https://api.themoviedb.org/3/search/movie?language=en-US&page=1';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
};



export async function fetchMovies (query: string): Promise<MovieHTTPResponse> {
    const response = await axios.get(url, {...options, params: {
        query: query,
        include_adult: false
    }});

    if(response.data.results.length === 0) {
        toast('No movies found for your request.');
    }
    return response.data;
}

