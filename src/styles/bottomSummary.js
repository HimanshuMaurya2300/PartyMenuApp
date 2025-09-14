import { StyleSheet } from "react-native";

export default StyleSheet.create({
    wrapper: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingTop: 0,
        elevation: 8
    },
    summaryBox: {
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#FFFAF4",
        padding: 12,
        borderBottom: 1,
        borderColor: "#1C1C1C33"
    },
    label: { fontSize: 15, fontWeight: "600" },
    count: { fontSize: 18, fontWeight: "700" },
    button: {
        backgroundColor: "#111",
        paddingVertical: 14,
        borderRadius: 12,
        margin: 16,
        alignItems: "center"
    },
    buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 }
});
