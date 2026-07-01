// screens/Vista3.js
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

export default function Vista3() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(null);
  const [status, setStatus] = useState("");

  const predictAge = async () => {
    try {
      const res = await axios.get(`https://api.agify.io/?name=${name}`);
      const edad = res.data.age;
      setAge(edad);

      if (edad < 30) {
        setStatus("Joven");
      } else if (edad < 60) {
        setStatus("Adulto");
      } else {
        setStatus("Anciano");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getImage = () => {
    if (status === "Joven") {
      return "https://cdn-icons-png.flaticon.com/512/194/194938.png";
    } else if (status === "Adulto") {
      return "https://cdn-icons-png.flaticon.com/512/194/194935.png";
    } else if (status === "Anciano") {
      return "https://cdn-icons-png.flaticon.com/512/194/194936.png";
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predicción de Edad</Text>
      <TextInput
        placeholder="Ingresa un nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={predictAge}>
        <Text style={styles.buttonText}>Predecir</Text>
      </TouchableOpacity>
      {age !== null && (
        <View style={styles.result}>
          <Text style={styles.resultText}>Edad estimada: {age}</Text>
          <Text style={styles.resultText}>Categoría: {status}</Text>
          {getImage() && (
            <Image source={{ uri: getImage() }} style={styles.image} />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f6fa",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2d3436",
  },
  input: {
    borderWidth: 1,
    borderColor: "#b2bec3",
    padding: 12,
    marginBottom: 15,
    width: "90%",
    borderRadius: 10,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#00b894",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  result: { marginTop: 25, alignItems: "center" },
  resultText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2d3436",
    marginVertical: 5,
  },
  image: { width: 120, height: 120, marginTop: 10 },
});
