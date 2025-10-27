import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Tab3History = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes do Histórico</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8d7da",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default Tab3History;
