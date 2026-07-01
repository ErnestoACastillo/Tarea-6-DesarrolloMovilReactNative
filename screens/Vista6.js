// screens/Vista6.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import axios from "axios";

export default function Vista6() {
  const [pokemon, setPokemon] = useState("");
  const [data, setData] = useState(null);

  const fetchPokemon = async () => {
    try {
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`,
      );
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getBackgroundColor = () => {
    if (!data) return "#f5f6fa";
    const type = data.types[0].type.name;
    switch (type) {
      case "fire":
        return "#ff7675";
      case "water":
        return "#74b9ff";
      case "electric":
        return "#ffeaa7";
      case "grass":
        return "#55efc4";
      case "psychic":
        return "#a29bfe";
      case "ice":
        return "#81ecec";
      case "dragon":
        return "#fab1a0";
      case "dark":
        return "#636e72";
      case "fairy":
        return "#fd79a8";
      default:
        return "#dfe6e9";
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
      <Text style={styles.title}>Busca tu Pokémon</Text>
      <TextInput
        placeholder="Ingresa un nombre (ej: pikachu)"
        value={pokemon}
        onChangeText={setPokemon}
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={fetchPokemon}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {data && (
        <View style={styles.result}>
          <Image
            source={{ uri: data.sprites.front_default }}
            style={styles.image}
          />
          <Text style={styles.resultText}>Nombre: {data.name}</Text>
          <Text style={styles.resultText}>
            Experiencia base: {data.base_experience}
          </Text>
          <Text style={styles.resultText}>
            Tipo: {data.types.map((t) => t.type.name).join(", ")}
          </Text>
          <Text style={styles.resultText}>Habilidades:</Text>
          {data.abilities.map((a, i) => (
            <Text key={i} style={styles.ability}>
              - {a.ability.name}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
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
    backgroundColor: "#6c5ce7",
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
  result: { alignItems: "center" },
  resultText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2d3436",
    marginVertical: 5,
  },
  ability: { fontSize: 16, color: "#636e72" },
  image: { width: 120, height: 120, marginVertical: 10 },
});
