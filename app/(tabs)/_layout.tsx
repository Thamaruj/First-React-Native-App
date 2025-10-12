import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StatusBar } from "react-native";

export default function TabsLayout() {
  return (
    <>
    <StatusBar barStyle="dark-content" />
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1c5ca1ff",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="dashboard"
        options={{
            title:"Dashboard",
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}>

      </Tabs.Screen>

    </Tabs>
    </>

  );
}
