import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity } from "react-native";
import styles from "../styles/ingredientScreen";

export default function IngredientScreen({ route, navigation }) {
    const { dish } = route.params;

    const ingredients = [
        {name: "Rice", quantity: "1 cup"},
        {name: "Tomato", quantity: "2"}, 
        {name: "Potato", quantity: "1"},
    ]

    return (
        <View style={styles.page}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                <Text style={styles.backIcon}>←</Text>
                <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
            {/* <Image source={{ uri: dish.image }} style={styles.image} /> */}
            <Image source={{ uri: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png" }} style={styles.image} />
            <Text style={styles.title}>{dish.name}</Text>
            <Text style={styles.description}>{dish.description}</Text>
            <Text style={styles.subtitle}>Ingredients</Text>
            <FlatList
                data={ingredients}
                keyExtractor={(item, i) => i.toString()}
                renderItem={({ item }) => (
                    <View style={styles.ingredientRow}>
                        <Text>{item.name}</Text>
                        <Text>{item.quantity}</Text>
                    </View>
                )}
            />
        </View>
    );
}
