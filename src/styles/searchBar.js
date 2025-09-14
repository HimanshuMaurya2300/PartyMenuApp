import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 12,
        elevation: 3,
        marginBottom: 12,
        marginHorizontal: 8,
        marginVertical: 8,
        paddingHorizontal: 12,
        height: 48
    },
    input: { flex: 1, fontSize: 15 },
    iconWrapper: { paddingHorizontal: 6 },
    icon: { fontSize: 16, marginRight: 16 }
});
