import React, { useMemo, useState } from "react";
import { View, Text, FlatList, Switch, Image } from "react-native";
import { dishes as allDishes } from "../data/mockDishes";
import CategoryTabs from "../components/CategoryTabs";
import SearchBar from "../components/SearchBar";
import DishCard from "../components/DishCard";
import BottomSummary from "../components/BottomSummary";
import styles from "../styles/dishListScreen";

export default function DishListScreen({ navigation }) {
    const [activeCategory, setActiveCategory] = useState("MAIN COURSE");
    const [search, setSearch] = useState("");
    const [vegOnly, setVegOnly] = useState(false);
    const [nonVegOnly, setNonVegOnly] = useState(false);
    const [selectedIds, setSelectedIds] = useState([]);

    const selectedCountsPerCategory = useMemo(() => {
        const counts = {};
        for (let d of allDishes) counts[d.mealType] = 0;
        for (let id of selectedIds) {
            const dish = allDishes.find(x => x.id === id);
            if (dish) counts[dish.mealType] = (counts[dish.mealType] || 0) + 1;
        }
        return counts;
    }, [selectedIds]);

    const filtered = useMemo(() => {
        return allDishes.filter(d => {
            if (d.mealType !== activeCategory) return false;

            if (vegOnly && nonVegOnly) {
            } else if (vegOnly) {
                if (d.type !== "VEG") return false;
            } else if (nonVegOnly) {
                if (d.type !== "NON-VEG") return false;
            }

            if (search.trim() !== "" && !d.name.toLowerCase().includes(search.toLowerCase())) return false;

            return true;
        });
    }, [activeCategory, search, vegOnly, nonVegOnly]);


    const toggleSelect = (id) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    return (
        <View style={styles.page}>
            <SearchBar value={search} onChange={setSearch} />
            <CategoryTabs active={activeCategory} onChange={setActiveCategory} counts={selectedCountsPerCategory} />

            <View style={styles.filtersRow}>
                <Text style={styles.selectedText}>Selected ({selectedIds.length})</Text>
                <View style={styles.switchRow}>
                    {/* <Text style={styles.switchLabel}>Veg only</Text> */}
                    <Image source={require("../../assets/veg.png")} style={styles.icon} />
                    <Switch value={vegOnly} onValueChange={setVegOnly} />
                </View>

                <View style={styles.switchRow}>
                    {/* <Text style={styles.switchLabel}>Non-Veg only</Text> */}
                    <Image source={require("../../assets/non-veg.png")} style={styles.icon} />
                    <Switch value={nonVegOnly} onValueChange={setNonVegOnly} />
                </View>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <DishCard
                        dish={item}
                        isSelected={selectedIds.includes(item.id)}
                        onToggleSelect={toggleSelect}
                        onViewIngredients={(dish) => navigation.navigate("Ingredients", { dish })}
                    />
                )}
                contentContainerStyle={styles.list}
            />

            <BottomSummary totalSelected={selectedIds.length} onContinue={() => { }} />
        </View>
    );
}
