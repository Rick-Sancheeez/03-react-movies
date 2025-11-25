import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
//import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

import {fetchMovies} from '../../services/movieService'

import  { Toaster } from "react-hot-toast";
import { useState } from "react";

import type {Movie} from '../../types/movie'; 
import ErrorMessage from "../ErrorMessage/ErrorMessage";

export default function App() {
    
    const[isModalOpen, setIsModalOpen] = useState(false);
    const[isLoaderShown, setIsLoaderShown] = useState(false);
    const[isMovie, setIsMovie] = useState<Movie[]>([]);
    const[selectedMovie, setSelectedMovie] = useState<Movie>();
    const[isErrorComponent, setIsErrorComponent] = useState(false);
    
    const openModal = (movie: Movie) => {
        setIsModalOpen(true);
        setSelectedMovie(movie);
    }
    



    async function handleSubmit(query: string) {
        setIsErrorComponent(false);
        setIsLoaderShown(true);
        try {
            const data = await fetchMovies(query);
            setIsMovie(data.results);
        } catch {
            setIsErrorComponent(true);
        } finally {
            setIsLoaderShown(false);
        }
    }


    return (
        <>  
            <SearchBar onSubmit={handleSubmit} />

            {isMovie.length > 0 && <MovieGrid movies={isMovie} openModal={openModal}/>}
            {isModalOpen && selectedMovie && <MovieModal onClose={() => setIsModalOpen(false)} movie={selectedMovie}/>} 
            {isLoaderShown && <Loader />}
            {isErrorComponent && <ErrorMessage />}
            <Toaster />
        </>
    );
}