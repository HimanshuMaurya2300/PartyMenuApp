import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {paddingHorizontal: 8, paddingVertical: 15 },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
        marginRight: 10,
        height: 35,
        // elevation: 2
    },
    activeTab: { backgroundColor: "#ff9a2e" },
    inactiveTab: { borderWidth: 1, borderColor: "#ADADAD" },
    text: { fontWeight: "600", fontSize: 14 },
    activeText: { color: "#fff" },
    inactiveText: { color: "#444" }
});
