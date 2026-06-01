import {create} from "zustand";
import {Movie} from "../common/model";
import movieData from '../Resources/movies.json';

export type MovieStore = {
    allMovies: Movie[];
    shownMovies: Movie[];
    setShownMovies: (movieList: Movie[]) => void;
    selectedMovieId: number;
    setSelectedMovieId: (id: number) => void;
    setAllMovies: (movies: Movie[]) => void;
}

export const useMovieStore = create<MovieStore>((set) => ({
    allMovies: movieData,
    shownMovies: [],
    setShownMovies: (movieList: Movie[]) => {
        set({shownMovies: movieList})
    },
    selectedMovieId: -1,
    setSelectedMovieId: (id: number) => {
        set({selectedMovieId: id});
    },
    setAllMovies: (movies: Movie[]) => {
        set({allMovies: movies})
    }
}));