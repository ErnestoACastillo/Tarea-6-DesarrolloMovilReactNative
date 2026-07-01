// screens/Vista2.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import axios from "axios";

export default function Vista2() {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");

  const predictGender = async () => {
    try {
      const res = await axios.get(`https://api.genderize.io/?name=${name}`);
      setGender(res.data.gender);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predicción de Género</Text>
      <TextInput
        placeholder="Ingresa un nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={predictGender}>
        <Text style={styles.buttonText}>Predecir</Text>
      </TouchableOpacity>
      {gender ? (
        <View
          style={[
            styles.resultBox,
            { backgroundColor: gender === "male" ? "#3498db" : "#e84393" },
          ]}
        >
          <Text style={styles.resultText}>Género: {gender}</Text>
        </View>
      ) : null}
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
    backgroundColor: "#6c5ce7",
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
  resultBox: {
    marginTop: 25,
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  resultText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
});
