// screens/Vista7.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
  FlatList,
} from "react-native";
import axios from "axios";

export default function Vista7() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(
          "https://news.harvard.edu/gazette/wp-json/wp/v2/posts?per_page=3",
        );
        setPosts(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPosts();
  }, []);

  const renderItem = ({ item }) => {
    const title = item.title.rendered;
    const excerpt = item.excerpt.rendered.replace(/<[^>]+>/g, ""); // limpiar HTML
    const link = item.link;

    return (
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.excerpt}>{excerpt}</Text>
        <TouchableOpacity
          onPress={() => Linking.openURL(link)}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Visitar noticia</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Logo Harvard Gazette */}
      <Image
        source={{
          uri: "https://news.harvard.edu/wp-content/themes/gazette/assets/img/harvard-gazette-logo.png",
        }}
        style={styles.logo}
      />
      <Text style={styles.header}>Últimas Noticias</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa", padding: 20 },
  logo: {
    width: 200,
    height: 40,
    alignSelf: "center",
    marginBottom: 20,
    resizeMode: "contain",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  excerpt: { fontSize: 14, color: "#636e72", marginBottom: 10 },
  button: {
    backgroundColor: "#c0392b",
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
