import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import axios from "axios";

export default function Vista4() {
  const [country, setCountry] = useState("");
  const [universities, setUniversities] = useState([]);

  const fetchUniversities = async () => {
    try {
      const res = await axios.get(
        `http://universities.hipolabs.com/search?country=${country}`,
      );
      setUniversities(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Universidades por País</Text>
      <TextInput
        placeholder="Ingresa un país (ej: Mexico)"
        value={country}
        onChangeText={setCountry}
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={fetchUniversities}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      <FlatList
        data={universities}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.university}>{item.name}</Text>
            <Text style={styles.link}>{item.web_pages[0]}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa", padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#2d3436",
  },
  input: {
    borderWidth: 1,
    borderColor: "#b2bec3",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#0984e3",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  card: {
    backgroundColor: "#dfe6e9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  university: { fontSize: 18, fontWeight: "bold", color: "#2d3436" },
  link: { fontSize: 14, color: "#636e72" },
});
