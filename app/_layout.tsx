import { Stack } from "expo-router";
import React from "react";
import { AppProviders } from "./context";

export default function RootLayout() {
  return (
    <AppProviders>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Minhas Tarefas" }} />
        <Stack.Screen name="detail" options={{ title: "Detalhe" }} />
        <Stack.Screen name="settings" options={{ title: "Sobre / Config." }} />
      </Stack>
    </AppProviders>
  );
}
