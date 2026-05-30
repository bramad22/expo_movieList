import {Movie} from "../common/model";
import {Image, Pressable, StyleSheet, Text, View} from "react-native";
import {useState} from "react";
import {MaterialIcons} from "@expo/vector-icons";

interface MovieItemProps {
    item: Movie;
}

export const MovieItem = ({item} : MovieItemProps) => {

    const [isFavorite, setIsFavorite] = useState(item.favorite);

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite);
    };

    return (
        <>
            <View style={styles.itemContainer}>
                <View style={styles.posterContainer}>
                    <Image
                        style={styles.poster}
                        source={{ uri: item.image }}
                    />
                    <Pressable
                        style={styles.favoriteButton}
                        onPress={toggleFavorite}
                    >
                        <MaterialIcons
                            name={isFavorite ? "star" : "star-outline"}
                            size={28}
                            color={isFavorite ? "#FFD700" : "#FFFFFF"}
                        />
                    </Pressable>
                </View>
                <Text style={styles.title}>{item.title} ({item.year})</Text>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    poster: {
        width: "100%",
        aspectRatio: 2 / 3,
        borderRadius: 10,
    },
    itemContainer: {
        minHeight: 350,
        width: '50%',
        margin: 'auto',
        padding: 8,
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
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 20,
        padding: 4,
    },
})