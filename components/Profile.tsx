import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ProfileProps {
  name: string;
  age: number;
}

const Profile: React.FC<ProfileProps> = ({ name, age }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nama: {name}</Text>
      <Text style={styles.text}>Umur: {age} tahun</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 20,
  },
  text: {
    fontSize: 18,
    marginVertical: 2,
  },
});

export default Profile;
