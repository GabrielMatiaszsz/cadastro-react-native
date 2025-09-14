import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useItems } from "./context";

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { items, updateItem, toggleFavorite } = useItems();

  const item = items.find((it) => it.id === id);

  const [title, setTitle] = useState(item?.title ?? "");
  const [desc, setDesc] = useState(item?.description ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!item) {
      Alert.alert("Aviso", "Item não encontrado.", [{ text: "Ok", onPress: () => router.back() }]);
    }
  }, [item]);

  if (!item) return null;

  const onSave = async () => {
    if (!title.trim()) {
      Alert.alert("Validação", "Título é obrigatório.");
      return;
    }
    try {
      setSaving(true);
      await new Promise((r) => setTimeout(r, 250)); // simula I/O
      updateItem(item.id, { title: title.trim(), description: desc.trim() });
      Alert.alert("Sucesso", "Item atualizado!");
    } catch {
      Alert.alert("Erro", "Falha ao salvar alterações.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={s.container}>
      <View style={s.card}>
        <Text style={s.title}>Editar item</Text>

        <TextInput
          style={s.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Título"
          accessibilityLabel="Editar título"
        />

        <TextInput
          style={[s.input, { height: 90 }]}
          value={desc}
          onChangeText={setDesc}
          placeholder="Descrição"
          multiline
          accessibilityLabel="Editar descrição"
        />

        <View style={{ gap: 8, marginTop: 4 }}>
          {saving ? (
            <ActivityIndicator accessibilityLabel="Salvando" />
          ) : (
            <Button title="Salvar" onPress={onSave} accessibilityLabel="Salvar alterações" />
          )}

          <Button
            title={item.favorite ? "Remover favorito" : "Marcar favorito"}
            onPress={() => toggleFavorite(item.id)}
            accessibilityLabel="Alternar favorito"
          />

          <Button title="Voltar" onPress={() => router.back()} />
        </View>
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
    gap: 10,
  },
  title: { fontSize: 18, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
});
