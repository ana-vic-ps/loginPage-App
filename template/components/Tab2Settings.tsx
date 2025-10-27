import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Tab2Settings = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurações do Perfil</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#d1ecf1",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default Tab2Settings;
