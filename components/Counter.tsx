import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface iCounter {
  handleIncrement: () => void;
  handleDecrement: () => void;
  value: number;
  children?: React.ReactNode;
}

const Counter = ({
  handleIncrement,
  handleDecrement,
  value,
  children,
}: iCounter) => {
  return (
    <View style={styles.counterContainer}>
      <Text style={styles.value}>{value}</Text>
      <TouchableOpacity style={styles.button} onPress={handleIncrement}>
        <Text style={styles.buttonText}>INCREMENT</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleDecrement}>
        <Text style={styles.buttonText}>DECREMENT</Text>
      </TouchableOpacity>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  counterContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  value: {
    fontSize: 18,
    marginBottom: 4,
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
});

export default Counter;
