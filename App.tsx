import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { Navigation } from "./src/routes/Navegation";
import UserContextProvider from "./src/context/UserContext";

export default function App() {
  return (
    <UserContextProvider>
      <NavigationContainer>
          <Navigation/>
      </NavigationContainer>
    </UserContextProvider>
  );
}

