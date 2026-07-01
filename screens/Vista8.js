// screens/Vista8.js
import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";

export default function Vista8() {
  const openEmail = () => {
    Linking.openURL("mailto:Ernestoacastilloh@gmail.com");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Acerca de mí</Text>

      <View style={styles.card}>
        <Image source={require("../assets/foto1.jpg")} style={styles.photo} />

        {/* Datos personales */}
        <Text style={styles.name}>Ernesto A. Castillo Herrera</Text>
        <Text style={styles.info}>Matrícula: 2023-1053</Text>
        <Text style={styles.info}>Correo: Ernestoacastilloh@gmail.com</Text>

        {/* Mensaje profesional */}
        <Text style={styles.message}>
          Desarrollador de aplicaciones móviles con experiencia en React Native.
          {"\n"}
          Disponible para proyectos freelance y colaboraciones profesionales.
        </Text>

        {/* Botón de contacto */}
        <TouchableOpacity style={styles.button} onPress={openEmail}>
          <Text style={styles.buttonText}>📧 Contactar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa", padding: 20 },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#2d3436",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
  },
  photo: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: "#0984e3",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2d3436",
    textAlign: "center",
  },
  info: {
    fontSize: 16,
    color: "#636e72",
    marginBottom: 4,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    textAlign: "center",
    color: "#2d3436",
    marginVertical: 20,
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#0984e3",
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
});
