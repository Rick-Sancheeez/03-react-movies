import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
//import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

import {fetchMovies} from '../../services/movieService'

import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";

import type {Movie} from '../../types/movie'; 
import ErrorMessage from "../ErrorMessage/ErrorMessage";

export default function App() {
    
    //const[isModalOpen, setIsModalOpen] = useState(false);
    const[isLoading, setIsLoading] = useState(false);
    const[isMovie, setIsMovie] = useState<Movie[]>([]);
    const[selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const[isError, setIsError] = useState(false);
    
    const openModal = (movie: Movie) => {
        //setIsModalOpen(true);
        setSelectedMovie(movie);
    }
    



    async function handleSubmit(query: string) {
        setIsError(false);
        setIsLoading(true);
        try {
            const data = await fetchMovies(query);
            if(data.results.length === 0) {
                toast('No movies found for your request.');
            }
            setIsMovie(data.results);
        } catch {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <>  
            <SearchBar onSubmit={handleSubmit} />

            {isMovie.length > 0 && <MovieGrid movies={isMovie} onSelect={openModal}/>}
            {selectedMovie && <MovieModal onClose={() => setSelectedMovie(null)} movie={selectedMovie}/>} 
            {isLoading && <Loader />}
            {isError && <ErrorMessage />}
            <Toaster />
        </>
    );
}