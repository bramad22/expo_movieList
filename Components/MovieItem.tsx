import {Movie} from "../common/model";
import {Image, Pressable, StyleSheet, Text, TouchableHighlight, View} from "react-native";
import {MaterialIcons, FontAwesome, MaterialCommunityIcons} from "@expo/vector-icons";
import {useMovieStore} from "../Stores/MovieStore";
import {Swipeable} from "react-native-gesture-handler";
import {RenderLeftAction} from "./RenderLeftAction";

interface MovieItemProps {
    movie: Movie;
}

enum genreIcons {
    "Action" = "run",
    "Horror" = "ghost",
    "Drama" = "drama-masks",
    "Crime" = "pistol",
    "Adventure" = "treasure-chest",
    "Sport" = "car-sports"
}

export const MovieItem = ({movie} : MovieItemProps) => {

    const {shownMovies, setShownMovies, selectedMovieId, setSelectedMovieId, setAllMovies, allMovies} = useMovieStore();

    const isSelected = () => {
        return selectedMovieId == movie.id;
    }

    const handleFavourite = () => {
        setShownMovies(shownMovies.map(m =>
            m.id == movie.id ? {...m, favorite: !m.favorite} : m
        ))
    }

    const handleWatched = () => {
        setShownMovies(shownMovies.map(m =>
            m.id == movie.id ? {...m, watched: !m.watched} : m
        ))
    }

    const handleDelete = () => {
        setShownMovies(shownMovies.filter(m => m.id != movie.id));
        setAllMovies(allMovies.filter(m => m.id != movie.id));
    }

    const handleRenderLeftAction = () => {
        return (
            <TouchableHighlight
                style={styles.deleteButton}
            >
                <RenderLeftAction onDelete={() => handleDelete()}/>
            </TouchableHighlight>
        )
    }

    return (
        <>
                <Pressable
                    style={[styles.itemContainer, isSelected() && styles.selectedMovie]}
                    onPress={() => isSelected() ? setSelectedMovieId(-1) : setSelectedMovieId(movie.id)}
                >
                    <Swipeable
                        renderLeftActions={handleRenderLeftAction}
                    >
                    <View style={styles.posterContainer}>
                        <Image
                            style={styles.poster}
                            source={{ uri: movie.image }}
                        />
                        <Pressable
                            style={styles.favoriteButton}
                            onPress={() => handleFavourite()}
                        >
                            <MaterialIcons
                                name={"favorite"}
                                size={30}
                                color={movie.favorite ? "#ff0f0f" : "#FFF"}
                                style={{ position: 'absolute' }}
                            />
                            <MaterialIcons
                                name={'favorite-border'}
                                size={30}
                                color={movie.favorite ? "#4d0000" : "#000"}
                            />
                        </Pressable>
                    </View>

                    <Text style={styles.title}>{movie.title} ({movie.year})</Text>

                    <View style={styles.contentView}>
                        <Text style={styles.title}>{movie.rating} / 10</Text>
                        <MaterialIcons
                            name="star"
                            size={16}
                            color="#f5ea35"
                        />
                    </View>

                    <View style={[styles.contentView, {gap: '40%',}]}>
                        <MaterialCommunityIcons
                            name={genreIcons[movie.genre as keyof typeof genreIcons]}
                            size={25}
                            color="#000"
                        />
                        <FontAwesome
                            name={"check-square-o"}
                            onPress={() => handleWatched()}
                            size={25}
                            color={movie.watched ? "#309121FF" : "#000"}
                        />
                    </View>
                    </Swipeable>
                </Pressable>
        </>
    );
};

const styles = StyleSheet.create({
    poster: {
        width: '100%',
        aspectRatio: 2 / 3,
        borderRadius: 10,
    },
    itemContainer: {
        minHeight: 350,
        alignSelf: 'flex-start',
        width: '46%',
        margin: '2%',
        elevation: 8,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 4,
    },
    title: {
        textAlign: 'center',
        fontWeight: '800',
    },
    posterContainer: {
        position: 'relative',
    },
    favoriteButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 1,
    },
    selectedMovie: {
        backgroundColor: '#c9bba1',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: '#9b917f'
    },
    contentView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 7
    },
    deleteButton: {
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%'
    }
})