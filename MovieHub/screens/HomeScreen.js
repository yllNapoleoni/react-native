
import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import { getPopularMovies } from "../services/tmdb";

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPopularMovies();

      setMovies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>MOVIEHUB</Text>

      <Text style={styles.subtitle}>
        Discover your next favorite movie.
      </Text>

      <Text style={styles.heading}>
        Popular Movies
      </Text>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#EAB308"
          style={{ marginTop: 40 }}
        />
      )}

      {error !== "" && (
        <View>
          <Text style={styles.error}>{error}</Text>

          <TouchableOpacity
            style={styles.retry}
            onPress={loadMovies}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !error && (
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
                ⭐ {movie.rating} · {movie.year}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101014",
    padding: 20
  },
  logo: {
    color: "#EAB308",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 40
  },
  subtitle: {
    color: "#999",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 30
  },
  heading: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 20
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },
  movie: {
    width: "48%",
    marginBottom: 25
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
    color: "#aaa",
    fontSize: 12,
    marginTop: 5
  },
  error: {
    color: "#ff6b6b",
    textAlign: "center",
    marginTop: 20
  },
  retry: {
    backgroundColor: "#EAB308",
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center"
  },
  retryText: {
    color: "#101014",
    fontWeight: "bold"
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
