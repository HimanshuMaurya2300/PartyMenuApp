import { StyleSheet } from "react-native";

export default StyleSheet.create({
    page: { flex: 1, backgroundColor: "#fff", padding: 16 },
    backBtn: {flexDirection: "row", alignItems: "center", marginBottom: 12 },
    backIcon: { fontSize: 20, marginRight: 4, paddingBottom: 6 },
    backText: { fontSize: 16, fontWeight: "600" },
    image: { width: "100%", height: 220, borderRadius: 14, marginBottom: 12 },
    title: { fontSize: 22, fontWeight: "800" },
    description: { color: "#777", marginTop: 8, marginBottom: 12 },
    subtitle: { marginTop: 12, fontSize: 18, fontWeight: "800", marginBottom: 8 },
    ingredientRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 12,
    }
});
