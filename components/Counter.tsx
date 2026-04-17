import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("📡 Sistema de Sensores Iniciado");
    const interval = setInterval(() => {
      console.log("allive");
      setCount((val) => val + 1);
    }, 2000);

    return () => {
      clearInterval(interval);
      console.log("📴 Sistema de Sensores Desligado");
    };
  }, []);

  return (
    <View>
      <Text>{count}</Text>
    </View>
  );
}
