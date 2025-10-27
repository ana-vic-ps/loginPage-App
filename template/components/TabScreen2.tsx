import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const TabScreen2 = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab 2 - Perfil</Text>
      <Button
        title="Ir para Configurações"
        onPress={() => navigation.navigate("Tab2Settings")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e8f4f8",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default TabScreen2;
