import React from "react";
import { SafeAreaView, StyleSheet, Switch, Text, View } from "react-native";
import { useItems, useThemeStore } from "./context";

export default function Settings() {
  const { theme, toggle } = useThemeStore();
  const { items } = useItems();

  return (
    <SafeAreaView style={s.container}>
      <View style={s.card}>
        <Text style={s.title}>Sobre / Configurações</Text>

        <View style={s.row}>
          <Text style={s.label}>Tema escuro</Text>
          <Switch value={theme === "dark"} onValueChange={toggle} />
        </View>

        <View style={s.row}>
          <Text style={s.label}>Total de itens</Text>
          <Text style={s.value}>{items.length}</Text>
        </View>

        <Text style={s.note}>
          Exemplo didático com Expo Router, navegação em Stack, estado global/local, formulário com
          validação, params entre telas, feedback de UI e acessibilidade básica.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#fff",
    gap: 12,
  },
  title: { fontSize: 18, fontWeight: "600" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  label: { fontSize: 16 },
  value: { fontWeight: "700", fontSize: 16 },
  note: { fontSize: 14, opacity: 0.7, marginTop: 12 },
});
