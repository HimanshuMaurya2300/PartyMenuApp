import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "../styles/bottomSummary";

export default function BottomSummary({ totalSelected, onContinue }) {
    return (
        <View style={styles.wrapper}>
            <View style={styles.summaryBox}>
                <Text style={styles.label}>Total Dish Selected  <Text style={styles.count}>{totalSelected}</Text></Text>
                <Image source={require("../../assets/right-arrow.png")} style={styles.image} />
            </View>
            <TouchableOpacity onPress={onContinue} style={styles.button}>
                <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
        </View>
    );
}
