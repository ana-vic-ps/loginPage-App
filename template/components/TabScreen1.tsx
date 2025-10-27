import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const TabScreen1 = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab 1 - Principal</Text>
      <Button
        title="Detalhes Tab 1"
        onPress={() => navigation.navigate("Tab1Details")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e8f5e8",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default TabScreen1;
