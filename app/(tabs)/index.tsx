import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import { useUser } from "@/context/UserContext";

export default function HomeScreen() {
  const { user, setUser } = useUser();

  const [form, setForm] = useState(user);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await AsyncStorage.getItem("user_data");
      if (data) {
        const parsed = JSON.parse(data);
        setUser(parsed);
        setForm(parsed);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveData = async () => {
    try {
      setUser(form);
      await AsyncStorage.setItem("user_data", JSON.stringify(form));
      alert("Datos guardados");
    } catch (error) {
      console.log(error);
    }
  };

  const clearData = async () => {
    await AsyncStorage.removeItem("user_data");
    setForm({
      name: "",
      email: "",
      carrera: "",
      semestre: "",
      darkMode: false,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formulario Usuario</Text>

      {/* Nombre */}
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={form.name}
        onChangeText={(text) => setForm({ ...form, name: text })}
      />

      {/* Correo */}
      <TextInput
        style={styles.input}
        placeholder="Correo"
        value={form.email}
        onChangeText={(text) => setForm({ ...form, email: text })}
      />

      {/* Carrera (ComboBox) */}
      <Text>Carrera:</Text>
      <Picker
        selectedValue={form.carrera}
        onValueChange={(value) => setForm({ ...form, carrera: value })}
      >
        <Picker.Item label="Selecciona una carrera" value="" />
        <Picker.Item label="Ingeniería en Sistemas" value="sistemas" />
        <Picker.Item label="Administración" value="admin" />
        <Picker.Item label="Contabilidad" value="conta" />
      </Picker>

      {/* Semestre */}
      <TextInput
        style={styles.input}
        placeholder="Semestre"
        value={form.semestre}
        onChangeText={(text) => setForm({ ...form, semestre: text })}
      />

      {/* Switch modo oscuro */}
      <View style={styles.switchContainer}>
        <Text>Modo Oscuro</Text>
        <Switch
          value={form.darkMode}
          onValueChange={(value) =>
            setForm({ ...form, darkMode: value })
          }
        />
      </View>

      <Button title="Guardar" onPress={saveData} />
      <View style={{ height: 10 }} />
      <Button title="Eliminar" onPress={clearData} />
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
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },
});