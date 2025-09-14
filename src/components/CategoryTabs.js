import React from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import styles from "../styles/categoryTabs";

const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

export default function CategoryTabs({ active, onChange, counts = {} }) {
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
            {categories.map(cat => {
                const isActive = active === cat;
                return (
                    <TouchableOpacity
                        key={cat}
                        onPress={() => onChange(cat)}
                        style={[styles.tab, isActive ? styles.activeTab : styles.inactiveTab]}
                    >
                        <Text style={[styles.text, isActive ? styles.activeText : styles.inactiveText]}>
                            {cat} {counts[cat] || 0}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
}
