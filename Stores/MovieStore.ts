import {create} from "zustand";

export type MovieStore = {
    movies: Movie[];
}

export const useMovieStore = create<MovieStore>((set) => ({
    artists: [],
}));