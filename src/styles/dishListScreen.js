import { StyleSheet } from "react-native";

export default StyleSheet.create({
    page: { flex: 1, backgroundColor: "#f9f9f9"},
    filtersRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 16,
        marginBottom: 6,
        paddingHorizontal: 12
    },
    selectedText: { fontWeight: "700", flex: 1 },
    switchRow: { flexDirection: "row", alignItems: "center", paddingLeft: 12},
    icon: { width: 20, height: 20 },
    list: { paddingBottom: 140 }
});
