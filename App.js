import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Vista1 from "./screens/Vista1";
import Vista2 from "./screens/Vista2";
import Vista3 from "./screens/Vista3";
import Vista4 from "./screens/Vista4";
import Vista5 from "./screens/Vista5";
import Vista6 from "./screens/Vista6";
import Vista7 from "./screens/Vista7";
import Vista8 from "./screens/Vista8";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Caja" component={Vista1} />
        <Tab.Screen name="Genero" component={Vista2} />
        <Tab.Screen name="Edad" component={Vista3} />
        <Tab.Screen name="Universidades" component={Vista4} />
        <Tab.Screen name="Clima" component={Vista5} />
        <Tab.Screen name="Pokémon" component={Vista6} />
        <Tab.Screen name="WordPress" component={Vista7} />
        <Tab.Screen name="Acerca de mí" component={Vista8} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
