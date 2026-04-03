import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useUser } from "@/context/UserContext";

export default function ProfileScreen() {
  const { name } = useUser();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <Text>Nombre leído desde Context:</Text>

      <Text style={styles.name}>
        {name || "No hay nombre disponible"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    color: "blue",
  },
});