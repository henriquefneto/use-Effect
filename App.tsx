import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import Counter from './components/Counter';

export default function App() {
  const [distance, setDistance] = useState(0);  
  const [visible, setVisible] = useState(true);
  const title = visible ? "Esconder Sensor" : "Mostrar Sensor";


  useEffect(() => {
    if (distance < 20) {
      Alert.alert("⚠️ PERIGO: Muito Próximo!");
    }
  },[distance]);

  return (
    <View style={styles.container}>
      <Text>Distância do carro</Text>
      <TextInput keyboardType="numeric" value={distance.toString()} onChangeText={(text) => setDistance(parseInt(text || "0"))}></TextInput>
      <Button title={title} onPress={() => setVisible(!visible)} />
      { visible && <Counter />}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
