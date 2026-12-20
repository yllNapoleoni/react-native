import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem("favorites");
      setFavorites(stored ? JSON.parse(stored) : []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Favorites</Text>

      {favorites.length === 0 ? (
        <Text style={styles.empty}>
          No favorite movies yet.
        </Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("Details", { movie: item })
              }
            >
              <Image
                source={{ uri: item.poster }}
                style={styles.poster}
              />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.rating}>⭐ {item.rating}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101014",
    padding: 16,
    paddingTop: 60
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20
  },
  empty: {
    color: "#999999",
    textAlign: "center",
    marginTop: 50,
    fontSize: 16
  },
  card: {
    flex: 1,
    margin: 8,
    marginBottom: 20
  },
  poster: {
    width: "100%",
    height: 230,
    borderRadius: 12,
    backgroundColor: "#222222"
  },
  title: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8
  },
  rating: {
    color: "#EAB308",
    marginTop: 4
  }
});