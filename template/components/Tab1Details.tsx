import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Tab1Details = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes Tab 1</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#d4edda",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default Tab1Details;
