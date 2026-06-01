import {StyleSheet, TouchableHighlight} from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

interface RenderLeftActionProps {
    onDelete: () => void
}

export const RenderLeftAction = ({onDelete} : RenderLeftActionProps) => {
    return (
        <>
            <TouchableHighlight style={styles.logo} onPress={onDelete}>
                <MaterialIcons name="delete-forever" size={26} color="white" />
            </TouchableHighlight>
        </>
    );
};

const styles = StyleSheet.create({
    logo: {
        width: 60,
        height: '100%',
        backgroundColor: '#f00',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10
    }
})