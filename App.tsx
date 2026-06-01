import {MovieScreen} from "./Screens/MovieScreen";
import {useMovieStore} from "./Stores/MovieStore";
import {useEffect} from "react";

export default function App() {

  const {allMovies, setShownMovies} = useMovieStore();

  useEffect(() => {
    setShownMovies(allMovies);
  }, []);

  return (
      <>
        <MovieScreen/>
      </>
  );
}