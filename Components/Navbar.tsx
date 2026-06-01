import {StyleSheet, View, TextInput} from "react-native";
import {useEffect, useState} from "react";
import {useMovieStore} from "../Stores/MovieStore";
import DropdownPicker from 'react-native-dropdown-picker';
import movieData from '../Resources/movies.json';


export const Navbar = () => {

    const {allMovies, setShownMovies} = useMovieStore();

    const [inputText, setInputText] = useState<string>('');

    const [open, setOpen] = useState(false);

    const [value, setValue] = useState("All");

    const [genres] = useState(["All", ...new Set(allMovies.map(movie => movie.genre))]);

    const [items, setItems] = useState(genres.map(genre => ({label: genre, value: genre})));

    useEffect(() => {

        let filteredMovies = movieData.filter(m => m.title.includes(inputText))

        if (value != "All") {
            filteredMovies = filteredMovies.filter(m => m.genre == value)
        }

        setShownMovies(filteredMovies);
    }, [inputText, value]);

    return (
        <View style={styles.navbar}>
            <TextInput
                style={styles.inputText}
                onChangeText={setInputText}
                value={inputText}
                placeholder="Search"
                placeholderTextColor="#999"
            />

            <DropdownPicker
                open={open}
                value={value}
                items={items}
                setOpen={setOpen}
                setValue={setValue}
                setItems={setItems}
                placeholder="All"
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
                textStyle={styles.dropdownText}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    navbar: {
        flexDirection: "row",
        backgroundColor: '#ffffff',
        padding: 15,
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1,
        gap: 15,
        elevation: 5,
        shadowColor: '#000',
        columnGap: 30,
    },
    inputText: {
        width: 150,
        height: 40,
        borderStyle: "solid",
        borderBottomWidth: 1,
    },
    dropdown: {
        width: 150,
        height: 40,
        borderColor: '#ccc',
    },
    dropdownContainer: {
        borderColor: '#ccc',
        maxHeight: 400,
    },
    dropdownText: {
        fontSize: 16,
    },
});