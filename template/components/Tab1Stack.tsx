import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import Tab1Screen from "./TabScreen1";
import Tab1DetailsScreen from "./Tab1Details";

const Stack = createStackNavigator();

const Tab1Stack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tab1Main"
        component={Tab1Screen}
        options={{ title: "Principal" }}
      />
      <Stack.Screen
        name="Tab1Details"
        component={Tab1DetailsScreen}
        options={{ title: "Detalhes" }}
      />
    </Stack.Navigator>
  );
};

export default Tab1Stack;
