import { StyleSheet } from "react-native";

export default StyleSheet.create({
    card: {
        flexDirection: "row",
        borderColor: "#F0F0F0",
        marginHorizontal: 8,
        paddingVertical: 25,
        borderBottomWidth: 1,
        padding: 12,
    },
    imageContainer: { position: "relative", justifyContent: "center", alignItems: "center" },
    buttonContainer: { position: "absolute", bottom: -8, right: 22 },
    titleContainer: { flexDirection: "row", alignItems: "center", gap: 8 },
    icon: { width: 16, height: 16, marginBottom: 4 },
    imageWrapper: { flex: 1, border: 1, borderColor: "#F0F0F0", borderRadius: 10, backgroundColor: "#ddd", alignItems: "center", justifyContent: "center", paddingLeft: 11 },
    image: { paddingLeft: 22, width: 90, height: 90, borderRadius: 10, marginRight: 12 },
    info: { flex: 1, justifyContent: "space-between", gap: 10 },
    title: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
    description: { color: "#777", fontSize: 13, marginBottom: 6 },
    actions: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    ingredientLinkContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
    ingredientLink: { color: "#ff9a2e", fontWeight: "600" },
    button: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignItems: "center"
    },
    addBtn: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ccc" },
    removeBtn: { right: -5, backgroundColor: "#fff", borderWidth: 1, borderColor: "#ccc", marginLeft: 22 },
    addText: { color: "#73AE78", fontWeight: "700" },
    removeText: { color: "#FF941A", fontWeight: "700" }
});
