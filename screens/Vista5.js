// screens/Vista5.js
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import axios from "axios";

export default function Vista5() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Usamos Santo Domingo como referencia para RD
        const res = await axios.get("https://wttr.in/SantoDomingo?format=j1");
        setWeather(res.data.current_condition[0]);
      } catch (error) {
        console.error(error);
      }
    };
    fetchWeather();
  }, []);

  const getMessage = () => {
    if (!weather) return "Cargando clima...";
    const desc = weather.weatherDesc[0].value.toLowerCase();
    if (desc.includes("sun") || desc.includes("soleado")) {
      return `Hoy en RD está soleado 🌞 con ${weather.temp_C} °C`;
    } else if (desc.includes("rain") || desc.includes("lluvia")) {
      return `Hoy en RD está lluvioso 🌧️ con ${weather.temp_C} °C`;
    } else if (desc.includes("cloud") || desc.includes("nublado")) {
      return `Hoy en RD está nublado 🌥️ con ${weather.temp_C} °C`;
    } else {
      return `Hoy en RD el clima es: ${weather.weatherDesc[0].value} con ${weather.temp_C} °C`;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clima en RD</Text>
      {weather ? (
        <View style={styles.result}>
          <Text style={styles.resultText}>{getMessage()}</Text>
          <Text style={styles.resultText}>Humedad: {weather.humidity} %</Text>
          <Text style={styles.resultText}>
            Viento: {weather.windspeedKmph} km/h
          </Text>
        </View>
      ) : (
        <Text style={styles.loading}>Cargando clima...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#2d3436",
  },
  result: { alignItems: "center" },
  resultText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2d3436",
    marginVertical: 5,
  },
  loading: { fontSize: 16, color: "#636e72" },
});
