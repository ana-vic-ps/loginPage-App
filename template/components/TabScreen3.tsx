import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const TabScreen3 = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab 3 - Histórico</Text>
      <Button
        title="Ver Detalhes do Histórico"
        onPress={() => navigation.navigate("Tab3History")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8e8f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default TabScreen3;
