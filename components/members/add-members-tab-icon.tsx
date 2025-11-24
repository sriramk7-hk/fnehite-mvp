import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, THEME_COLORS } from '@/constants/theme';
import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { router } from "expo-router";

export const AddMembersTabIcon = (props: BottomTabBarButtonProps) => {

    function NavigateAddmembers() {
        console.log("Navigate to Add Members Screen");
        router.replace('/(tabs)/(members)');
    }

    return (
        <TouchableOpacity onPress={() => NavigateAddmembers()} style={styles.button} activeOpacity={0.7}>
            <IconSymbol size={60} name="0.square" color={"#fff"} />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: Colors.light.tabIconSelected,
        height: 70,
        width: 70,
        position: 'absolute',
        top: -20,
        left: '50%',
        transform: [{ translateX: -33 }],
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        shadowColor: THEME_COLORS[500],
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
});