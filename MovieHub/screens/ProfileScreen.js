
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="person-circle" size={100} color="#EAB308" />

      <Text style={styles.title}>MovieHub User</Text>

      <Text style={styles.subtitle}>
        Welcome to your movie world.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>About MovieHub</Text>
        <Text style={styles.description}>
          Discover movies, explore new genres,
          and save your favorite films.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101014",
    alignItems: "center",
    padding: 25,
    paddingTop: 70
  },
  title: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 15
  },
  subtitle: {
    color: "#999",
    marginTop: 8
  },
  card: {
    backgroundColor: "#1C1C24",
    padding: 20,
    borderRadius: 15,
    marginTop: 40,
    width: "100%"
  },
  cardTitle: {
    color: "#EAB308",
    fontSize: 18,
    fontWeight: "bold"
  },
  description: {
    color: "#aaa",
    marginTop: 12,
    lineHeight: 23
  }
});
