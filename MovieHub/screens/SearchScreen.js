
import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import { searchMovies } from "../services/tmdb";

export default function SearchScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const query = search.trim();

    if (query.length < 2) {
      setMovies([]);
      setLoading(false);
      setError("");
      return;
    }

    let active = true;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const results = await searchMovies(query);

        if (active) {
          setMovies(results);
        }
      } catch (err) {
        if (active) {
          setError("Something went wrong. Try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Search Movies</Text>

      <Text style={styles.subtitle}>
        Find your next favorite movie.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Search for movies..."
        placeholderTextColor="#777"
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />

      {loading && (
        <ActivityIndicator
          size="large"
          color="#EAB308"
          style={{ marginTop: 25 }}
        />
      )}

      {error !== "" && (
        <Text style={styles.message}>{error}</Text>
      )}

      {!loading && !error && search.trim().length < 2 && (
        <Text style={styles.message}>
          Start typing to discover movies.
        </Text>
      )}

      {!loading && !error && search.trim().length >= 2 && movies.length === 0 && (
        <Text style={styles.message}>
          No movies found.
        </Text>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {movies.map((movie) => (
            <TouchableOpacity
              key={movie.id}
              style={styles.movie}
              onPress={() =>
                navigation.navigate("Details", { movie })
              }
            >
              {movie.poster ? (
                <Image
                  source={{ uri: movie.poster }}
                  style={styles.poster}
                />
              ) : (
                <View style={[styles.poster, styles.noPoster]}>
                  <Text style={styles.noPosterText}>
                    No Poster
                  </Text>
                </View>
              )}

              <Text style={styles.title} numberOfLines={1}>
                {movie.title}
              </Text>

              <Text style={styles.rating}>
                ⭐ {movie.rating}
              </Text>

              <Text style={styles.year}>
                {movie.year}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101014",
    padding: 20
  },
  heading: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 20
  },
  subtitle: {
    color: "#999",
    marginTop: 8,
    marginBottom: 22
  },
  input: {
    backgroundColor: "#1C1C24",
    color: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 15
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },
  movie: {
    width: "48%",
    marginBottom: 22
  },
  poster: {
    width: "100%",
    height: 230,
    borderRadius: 12
  },
  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 9
  },
  rating: {
    color: "#EAB308",
    marginTop: 5
  },
  year: {
    color: "#999",
    marginTop: 4
  },
  message: {
    color: "#999",
    textAlign: "center",
    marginTop: 25
  },
  noPoster: {
    backgroundColor: "#292932",
    justifyContent: "center",
    alignItems: "center"
  },
  noPosterText: {
    color: "#aaa"
  }
});
