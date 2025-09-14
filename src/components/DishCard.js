import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import styles from "../styles/dishCard";

export default function DishCard({ dish, isSelected, onToggleSelect, onViewIngredients }) {
    return (
        <View style={styles.card}>
            <View style={styles.info}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>{dish.name}</Text>
                    {dish.type === "VEG" ? <Image source={require("../../assets/veg.png")} style={styles.icon} /> : <Image source={require("../../assets/non-veg.png")} style={styles.icon} />}
                </View>
                <Text numberOfLines={2} style={styles.description}>{dish.description}
                    {/* <Text style={styles.readMore}>Read more</Text> */}
                </Text>

                <View style={styles.actions}>
                    <TouchableOpacity onPress={() => onViewIngredients(dish)} style={styles.ingredientLinkContainer}>
                        <Image source={require("../../assets/ingredient.png")} style={styles.icon} />
                        <Text style={styles.ingredientLink}>Ingredients</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.imageContainer}>
                <View style={styles.imageWrapper}>
                    <Image source={{ uri: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png" }} style={styles.image} />
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        onPress={() => onToggleSelect(dish.id)}
                        style={[styles.button, isSelected ? styles.removeBtn : styles.addBtn]}
                    >
                        <Text style={isSelected ? styles.removeText : styles.addText}>
                            {isSelected ? "Remove" : "Add +"}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
