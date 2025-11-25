import css from './MovieGrid.module.css';
import type {Movie} from '../../types/movie';

interface MovieGridProps {
    movies: Movie[];
    openModal: (movie: Movie) => void;
}

export default function MovieGrid ({movies, openModal} : MovieGridProps) {
    return (<ul className={css.grid}>
    {/* Набір елементів списку з фільмами */}
    {movies.map(movie => (
        <li key={movie.id} className={css.card} onClick={() => openModal(movie)}>
          <img
            className={css.image}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            loading="lazy"
          />
          <h2 className={css.title}>{movie.title}</h2>
        </li>
    ))}
    </ul>);
}