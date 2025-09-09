import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Switch, TouchableOpacity, Clipboard, Alert } from "react-native";

export default function App() {
  const [length, setLength] = useState("12");
  const [useDigits, setUseDigits] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useDigits) characters += "0123456789";
    if (useSymbols) characters += "!@#$%^&*()-_=+[]{};:,.<>?/";

    if (parseInt(length) < 4) {
      Alert.alert("Error", "Password length must be at least 4.");
      return;
    }

    let pwd = "";
    pwd += "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)];
    pwd += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
    if (useDigits) pwd += "0123456789"[Math.floor(Math.random() * 10)];
    if (useSymbols) pwd += "!@#$%^&*()-_=+[]{};:,.<>?/"[Math.floor(Math.random() * 30)];

    while (pwd.length < parseInt(length)) {
      pwd += characters[Math.floor(Math.random() * characters.length)];
    }

    setPassword(pwd.split("").sort(() => Math.random() - 0.5).join(""));
  };

  const copyToClipboard = () => {
    if (password) {
      Clipboard.setString(password);
      Alert.alert("Copied", "Password copied to clipboard!");
    }
  };

  const clearPassword = () => {
    setPassword("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔐 Password Generator</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Password length:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={length}
          onChangeText={setLength}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Include digits</Text>
        <Switch value={useDigits} onValueChange={setUseDigits} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Include symbols</Text>
        <Switch value={useSymbols} onValueChange={setUseSymbols} />
      </View>

      <Button title="Generate Password" onPress={generatePassword} color="#4CAF50" />
      <Button title="Copy to Clipboard" onPress={copyToClipboard} color="#2196F3" />
      <Button title="Clear" onPress={clearPassword} color="#f44336" />

      <Text style={styles.password}>{password}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  label: {
    color: "white",
    fontSize: 18,
    marginRight: 10,
  },
  input: {
    backgroundColor: "#2e2e2e",
    color: "white",
    padding: 8,
    width: 60,
    borderRadius: 5,
    textAlign: "center",
  },
  password: {
    fontSize: 24,
    color: "#00ffff",
    marginTop: 20,
    textAlign: "center",
  },
});
