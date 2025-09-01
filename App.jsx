import React from "react";

//navigators
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
//icons
import Icon from "react-native-vector-icons/FontAwesome";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Entypo from "react-native-vector-icons/Entypo";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
//components
import Home from "./src/screens/Home";
import Reorder from "./src/screens/Reorder";
import Cart from "./src/screens/Cart";
import DetailScreen from "./src/screens/DetailScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator initialRouteName="HOME" screenOptions={{headerShown:false}}>
      <Stack.Screen name="HOME" component={Home} />
      <Stack.Screen name="PRODUCT_DETAILS" component={DetailScreen} />
    </Stack.Navigator>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: "#e78a8aff",
        }}
      >
        <Tab.Screen
          name="HOME_STACK"
          component={HomeStack}
          options={{
            tabBarIcon: ({ size, color }) => (
              <Icon name="home" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="REORDER"
          component={Reorder}
          options={{
            tabBarIcon: ({ size, color }) => (
              <MaterialIcons name="reorder" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="CART"
          component={Cart}
          options={{
            tabBarIcon: ({ size, color }) => (
              <Entypo name="shopping-cart" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="USER"
          component={Cart}
          options={{
            tabBarIcon: ({ size, color }) => (
              <FontAwesome5 name="user" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({
  text: { color: "#dd0f0fff" },
});
