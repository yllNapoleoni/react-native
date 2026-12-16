
import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getMovieDetails
} from "../services/tmdb";

export default function DetailsScreen({ route }) {
  const { movie } = route.params;

  const [details, setDetails] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDetails();
    checkFavorite();
  }, [movie.id]);

  const loadDetails = async () => {
    try {
      const data = await getMovieDetails(movie.id);
      setDetails(data);
    } catch (error) {
      console.log("Details error:", error);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem("favorites");
      const favorites = stored ? JSON.parse(stored) : [];

      setIsFavorite(
        favorites.some((item) => item.id === movie.id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem("favorites");
      const favorites = stored ? JSON.parse(stored) : [];

      const exists = favorites.some(
        (item) => item.id === movie.id
      );

      const updated = exists
        ? favorites.filter((item) => item.id !== movie.id)
        : [...favorites, movie];

      await AsyncStorage.setItem(
        "favorites",
        JSON.stringify(updated)
      );

      setIsFavorite(!exists);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {details?.backdrop_path ? (
        <Image
          source={{
            uri: `https://image.tmdb.org/t/p/w1280${details.backdrop_path}`
          }}
          style={styles.backdrop}
        />
      ) : (
        <Image
          source={{ uri: movie.poster }}
          style={styles.backdrop}
        />
      )}

      <View style={styles.content}>
        <Text style={styles.title}>
          {details?.title || movie.title}
        </Text>

        <Text style={styles.metadata}>
          {details?.release_date || movie.year}
          {"  •  "}
          {details?.runtime
            ? `${details.runtime} min`
            : "Runtime unavailable"}
        </Text>

        <Text style={styles.rating}>
          ⭐ {details?.vote_average?.toFixed(1) || movie.rating}/10
        </Text>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={toggleFavorite}
        >
          <Text style={styles.favoriteText}>
            {isFavorite
              ? "♥ Remove from Favorites"
              : "♡ Add to Favorites"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Overview</Text>

        <Text style={styles.description}>
          {details?.overview || movie.description}
        </Text>

        <Text style={styles.heading}>Genres</Text>

        <View style={styles.genreContainer}>
          {(details?.genres || []).map((genre) => (
            <View key={genre.id} style={styles.genreTag}>
              <Text style={styles.genreText}>
                {genre.name}
              </Text>
            </View>
          ))}
        </View>

        {loading && (
          <ActivityIndicator
            color="#EAB308"
            size="large"
            style={{ marginTop: 25 }}
          />
        )}

        <Text style={styles.footer}>
          MovieHub • Discover Cinema
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101014"
  },
  backdrop: {
    width: "100%",
    height: 270,
    resizeMode: "cover"
  },
  content: {
    padding: 22
  },
  title: {
    color: "#fff",
    fontSize: 29,
    fontWeight: "bold"
  },
  metadata: {
    color: "#999",
    marginTop: 10,
    fontSize: 14
  },
  rating: {
    color: "#EAB308",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15
  },
  favoriteButton: {
    backgroundColor: "#EAB308",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 25
  },
  favoriteText: {
    color: "#101014",
    fontWeight: "bold",
    fontSize: 15
  },
  heading: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 12
  },
  description: {
    color: "#aaa",
    fontSize: 15,
    lineHeight: 25
  },
  genreContainer: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  genreTag: {
    backgroundColor: "#292932",
    padding: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8
  },
  genreText: {
    color: "#EAB308",
    fontSize: 13
  },
  footer: {
    color: "#666",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20
  }
});
