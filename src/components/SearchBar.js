import React from "react";
import { View, TextInput, TouchableOpacity, Image } from "react-native";
import styles from "../styles/searchBar";

export default function SearchBar({ value, onChange }) {
    return (
        <View style={styles.container}>
            <Image source={require("../../assets/left-arrow.png")} style={styles.icon} />
            <TextInput
                placeholder="Search dish for your party..."
                style={styles.input}
                value={value}
                onChangeText={onChange}
            />
            <TouchableOpacity style={styles.iconWrapper}>
                {/* <Text style={styles.icon}>🔍</Text> */}
                <Image source={require("../../assets/search.png")} style={styles.icon} />
            </TouchableOpacity>
        </View>
    );
}
