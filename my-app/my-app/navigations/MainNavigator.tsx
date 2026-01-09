import React from 'react';
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from '@react-navigation/native';

import WelcomeScreen from "../screens/Welcomescreen";
import ListaLocalScreen from "../screens/ListaLocalScreen";
import ImcScreen from "../screens/ImcScreen";
import ListaExternaScreen from "../screens/ListaExternaScreen";
import TransformacionScreen from "../screens/TransformacionScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="IMC" component={ImcScreen} />
      <Tab.Screen name="Transformacion" component={TransformacionScreen} />
      <Tab.Screen name="Local" component={ListaLocalScreen} />
      <Tab.Screen name="Externa" component={ListaExternaScreen} />
    </Tab.Navigator>
  );
}

export default function MainNav() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="MainTabs" 
          component={MyTabs}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}