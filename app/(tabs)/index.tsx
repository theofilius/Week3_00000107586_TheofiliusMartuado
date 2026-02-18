import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Counter from "../../components/Counter";

export default function App() {
  // Live counter value
  const [count, setCount] = useState(0);
  // Input for name
  const [inputName, setInputName] = useState("");
  // Stored values (shown above buttons)
  const [storedName, setStoredName] = useState("Anonymous");
  const [storedAge, setStoredAge] = useState(0);

  // Only changes the counter
  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);

  // On pass value, store the current name and count as age
  const handlePassValue = () => {
    setStoredName(inputName.trim() ? inputName : "Anonymous");
    setStoredAge(count);
  };

  return (
    <View style={styles.container}>
      <Text style={{ marginBottom: 4 }}>Halo nama ku, {storedName}!</Text>
      <Text style={{ marginBottom: 4 }}>Umur ku, {storedAge} tahun</Text>
      <Counter
        value={count}
        handleDecrement={handleDecrement}
        handleIncrement={handleIncrement}
      />
      <TouchableOpacity style={styles.button} onPress={handlePassValue}>
        <Text style={styles.buttonText}>PASS VALUE</Text>
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        placeholder="Input your name here"
        value={inputName}
        onChangeText={setInputName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "#1EA7FD",
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 4,
    marginVertical: 4,
    width: 180,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 8,
    marginTop: 16,
    width: 220,
    borderRadius: 4,
    backgroundColor: "#ffffff",
    textAlign: "center",
  },
});
