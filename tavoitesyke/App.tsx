import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [age, setAge] = useState<string>("");
  const [lower, setLower] = useState<number>(0);
  const [upper, setUpper] = useState<number>(0);

  const calculate = () => {
    const ageNum = Number(age);
    if (isNaN(ageNum)) {
      setLower(0);
      setUpper(0);
      return;
    }
    const lowerLimit = (220 - ageNum) * 0.65;
    const upperLimit = (220 - ageNum) * 0.85;
    setLower(Math.round(lowerLimit));
    setUpper(Math.round(upperLimit));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Tavoitesyke laskuri</Text>

      <TextInput
        style={styles.input}
        placeholder="Anna ikä"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Button title="Laske" onPress={calculate} />

      <Text style={styles.result}>Alaraja: {lower}</Text>
      <Text style={styles.result}>Yläraja: {upper}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#191f25ff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  header: {
    color: "#fff",
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    width: "80%",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
    textAlign: "center",
  },
  result: {
    color: "#fff",
    fontSize: 18,
    marginTop: 10,
  },
});

