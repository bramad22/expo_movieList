import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {FlatList} from "react-native";
import movieData from '../Resources/movies.json';
import {MovieItem} from "../Components/MovieItem";
import {useMovieStore} from "../Stores/MovieStore";
import {useState} from "react";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {Navbar} from "../Components/Navbar";

export const MovieScreen = () => {

    const {shownMovies, setShownMovies, allMovies, setAllMovies} = useMovieStore();
    const [refreshing, setRefreshing] = useState<boolean>(false)

    const refreshMovieList = () => {
        setRefreshing(true);
        setAllMovies(movieData)
        setShownMovies(movieData);
        setRefreshing(false);
    }

    return (
        <>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaProvider>
                    <SafeAreaView>
                        <Navbar/>
                        <FlatList
                            data={shownMovies}
                            numColumns={2}
                            keyExtractor={movies => movies.id.toString()}
                            renderItem={({item}) =>
                                <MovieItem movie={item}/>
                            }
                            refreshing={refreshing}
                            onRefresh={refreshMovieList}
                        />
                    </SafeAreaView>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        </>
    );
};