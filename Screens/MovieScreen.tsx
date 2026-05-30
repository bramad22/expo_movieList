import movieData from '../Resources/movies.json';
import {useState} from "react";
import {Movie} from "../common/model";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {FlatList, StyleSheet} from "react-native";
import {MovieItem} from "../Components/MovieItem";

export const MovieScreen = () => {

    const [movies, setMovies] = useState<Movie[]>(movieData);

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView>
                    <FlatList
                        data={movies}
                        numColumns={2}
                        keyExtractor={products => products.id.toString()}
                        renderItem={({item}) =>
                            <MovieItem item={item}/>
                        }
                    />
                </SafeAreaView>
            </SafeAreaProvider>
        </>
    );
};