import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Tab2Screen from "./TabScreen2";
import Tab2SettingsScreen from "./Tab2Settings";

const Stack = createStackNavigator();

const Tab2Stack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tab2Main"
        component={Tab2Screen}
        options={{ title: "Perfil" }}
      />
      <Stack.Screen
        name="Tab2Settings"
        component={Tab2SettingsScreen}
        options={{ title: "Configurações" }}
      />
    </Stack.Navigator>
  );
};

export default Tab2Stack;
