import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Tab3Screen from "./TabScreen3";
import Tab3HistoryScreen from "./Tab3History";

const Stack = createStackNavigator();

const Tab3Stack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tab3Main"
        component={Tab3Screen}
        options={{ title: "Histórico" }}
      />
      <Stack.Screen
        name="Tab3History"
        component={Tab3HistoryScreen}
        options={{ title: "Detalhes do Histórico" }}
      />
    </Stack.Navigator>
  );
};

export default Tab3Stack;
